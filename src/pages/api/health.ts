import type { NextApiRequest, NextApiResponse } from "next";
import {
  fetchUpstream,
  getUpstreamUrl,
  upstreamAuthHeaders,
} from "../../server/upstream";

/**
 * What the playground shows as "API Health".
 *
 * This calls the backend's authenticated /status, not the public /health, so
 * "ok" means the whole path works: the API is reachable, our OIDC token is
 * accepted and the model is loaded. (The public /health ignores credentials,
 * so it stayed green even while every real request was rejected.)
 */
// Two short attempts (8 s together, as the single attempt used to be): a normal answer takes
// 0.5-2 s, so an attempt that is still silent after 4.5 s is stuck and a retry is the better bet.
const ATTEMPT_TIMEOUTS_MS = [4500, 3500];
// "ok" but slower than this is reported as slow, so a sluggish API is not shown as plain healthy.
const SLOW_MS = 4000;

export type HealthStatus =
  | "ok"
  | "auth_failed"
  | "model_unavailable"
  | "unreachable"
  | "misconfigured";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const fail = (code: number, status: HealthStatus) => {
    res.setHeader("Cache-Control", "no-store");
    return res.status(code).json({ status });
  };

  const apiUrl = getUpstreamUrl();
  const authHeaders = upstreamAuthHeaders(req);
  if (!apiUrl || !authHeaders) {
    return fail(503, "misconfigured");
  }

  try {
    const { response, elapsedMs } = await fetchUpstream(
      "GET /status",
      `${apiUrl}/status`,
      { method: "GET", headers: authHeaders },
      { timeoutsMs: ATTEMPT_TIMEOUTS_MS, slowMs: SLOW_MS }
    );

    if (response.status === 401) return fail(503, "auth_failed");
    if (response.status === 503) return fail(503, "model_unavailable");
    if (!response.ok) return fail(502, "unreachable");

    const data = await response.json();
    if (data?.status !== "ok" || data?.model !== "loaded") {
      return fail(503, "model_unavailable");
    }

    // The API's release version ("1.0.6", or "dev"), shown next to the health
    // message. Only a short, plain token is passed on: it comes from another
    // service and ends up in the page.
    const version =
      typeof data.version === "string" && /^[\w.+-]{1,32}$/.test(data.version)
        ? data.version
        : undefined;

    // Healthy answers are shared at the edge. After a minute the old answer is still served
    // at once and refreshed in the background; the stale window (10 min) is longer than the
    // monitor's 5 min ping, so a visitor never waits for the full path (cold function, new TLS
    // connection to the API). Without it, a quiet spell of ~90 s made the next visitor wait ~1 s.
    // Failures are never cached (see fail()).
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=600");
    return res.status(200).json({
      status: "ok" satisfies HealthStatus,
      ...(version && { version }),
      ...(elapsedMs >= SLOW_MS && { slow: true }),
    });
  } catch (error) {
    console.error(
      "Error in /api/health:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return fail(503, "unreachable");
  }
}
