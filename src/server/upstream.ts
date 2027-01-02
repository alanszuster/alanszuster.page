import type { NextApiRequest } from "next";
import { cloudRunHeaders } from "./cloudRun";

/**
 * Helpers for calling the doodleai API from the Next.js API routes.
 *
 * Authentication is an OIDC token that Vercel issues to this function
 * (`x-vercel-oidc-token` header). The backend verifies it against Vercel's
 * public keys, so no shared secret has to be stored or rotated.
 */

/** Base URL of the doodleai API, or undefined when it is not configured. */
export function getUpstreamUrl(): string | undefined {
  return process.env.AI_APP_ENDPOINT || undefined;
}

/** The Vercel OIDC token for the current request, if there is one. */
export function getOidcToken(req: NextApiRequest): string | undefined {
  const header = req.headers["x-vercel-oidc-token"];
  const fromHeader = Array.isArray(header) ? header[0] : header;
  if (fromHeader) return fromHeader;

  // `vercel env pull` writes VERCEL_OIDC_TOKEN for local development. On Vercel
  // the header is the source of truth (the env var there is a stale build token).
  if (!process.env.VERCEL) return process.env.VERCEL_OIDC_TOKEN || undefined;
  return undefined;
}

/**
 * Headers that authenticate a request to the doodleai API, or null when no
 * OIDC token is available (the backend would refuse the request anyway).
 */
export function upstreamAuthHeaders(
  req: NextApiRequest
): Record<string, string> | null {
  const token = getOidcToken(req);
  return token ? { Authorization: `Bearer ${token}` } : null;
}

/** Statuses that mean "the gateway in front of the API failed", not "the API answered". */
export const GATEWAY_FAILURES = [502, 504];

export interface UpstreamCall {
  response: Response;
  /** Time spent on all attempts together. */
  elapsedMs: number;
  attempts: number;
  /** Sent as X-Request-ID, so a line in the API's log can be matched with this call. */
  requestId: string;
}

/**
 * Calls the doodleai API, retrying once when the call stalls or the gateway in front of it fails.
 *
 * Hugging Face sometimes holds a request for 20-40 s before it reaches the container while
 * the very next request is answered at once (the app logged 0-5 ms for requests that took
 * 18-40 s from the outside). A short first attempt and a retry on a new connection turn most
 * of those stalls into a slightly slow answer instead of an error.
 *
 * Only a thrown error (timeout, connection failure) or a gateway status is retried, never a
 * real answer from the API (401, 429, 503 "model not loaded" ...), so only idempotent
 * requests belong here. Every retry, failure and slow call is logged with the request id.
 *
 * `timeoutsMs` has one entry per attempt. When the last attempt fails the error is thrown.
 */
export async function fetchUpstream(
  label: string,
  url: string,
  init: RequestInit & { headers?: Record<string, string> },
  { timeoutsMs, slowMs }: { timeoutsMs: number[]; slowMs: number }
): Promise<UpstreamCall> {
  const requestId = crypto.randomUUID();
  const started = Date.now();
  const log = (message: string) =>
    console.warn(`[upstream] ${label} request_id=${requestId} ${message}`);

  for (let attempt = 1; attempt <= timeoutsMs.length; attempt++) {
    const last = attempt === timeoutsMs.length;
    const attemptStarted = Date.now();
    try {
      const gateway = await cloudRunHeaders(url, init.headers);
      const response = await fetch(url, {
        ...init,
        headers: { ...init.headers, ...gateway, "X-Request-ID": requestId },
        signal: AbortSignal.timeout(timeoutsMs[attempt - 1]),
      });
      if (GATEWAY_FAILURES.includes(response.status) && !last) {
        log(`attempt=${attempt} gateway_status=${response.status} ms=${Date.now() - attemptStarted} retrying`);
        continue;
      }
      const elapsedMs = Date.now() - started;
      if (attempt > 1 || elapsedMs >= slowMs) {
        log(`attempt=${attempt} status=${response.status} total_ms=${elapsedMs}`);
      }
      return { response, elapsedMs, attempts: attempt, requestId };
    } catch (error) {
      const reason = error instanceof Error ? error.name : "Error";
      log(`attempt=${attempt} failed=${reason} ms=${Date.now() - attemptStarted}${last ? "" : " retrying"}`);
      if (last) throw error;
    }
  }
  // Unreachable: the loop either returns or throws on its last attempt.
  throw new Error("No attempts configured");
}
