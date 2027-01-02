/**
 * The doodleai API on Google Cloud Run is private: Cloud Run only lets a request through when it
 * carries a Google ID token. We get one without any stored key, by exchanging the function's
 * Vercel OIDC token (Workload Identity Federation) and asking for an ID token of the account
 * that is allowed to call the service.
 *
 * It goes in X-Serverless-Authorization, so Authorization still carries the Vercel token for
 * the API's own check. Without the two environment variables nothing is added.
 */

const STS_URL = "https://sts.googleapis.com/v1/token";
const IAM_URL = "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts";
const TIMEOUT_MS = 3000;
// Google ID tokens live for an hour; renew well before that.
const CACHE_MS = 50 * 60 * 1000;

let cached: { audience: string; token: string; expiresAt: number } | undefined;

/** For tests. */
export function clearIdTokenCache(): void {
  cached = undefined;
}

async function postJson(url: string, body: unknown, bearer?: string) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(bearer && { Authorization: `Bearer ${bearer}` }),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    // The body may echo token details, so only the status is reported.
    throw new Error(`Google token request failed with status ${response.status}`);
  }
  return response.json();
}

/** Extra headers for a call to `url`, given the headers that authenticate us to the API. */
export async function cloudRunHeaders(
  url: string,
  headers: Record<string, string> = {}
): Promise<Record<string, string>> {
  const provider = process.env.GCP_WORKLOAD_IDENTITY_PROVIDER;
  const serviceAccount = process.env.GCP_INVOKER_SERVICE_ACCOUNT;
  const vercelToken = headers.Authorization?.replace(/^Bearer /, "");
  if (!provider || !serviceAccount || !vercelToken) return {};

  const audience = new URL(url).origin;
  if (!cached || cached.audience !== audience || cached.expiresAt <= Date.now()) {
    const federated = await postJson(STS_URL, {
      audience: `//iam.googleapis.com/${provider}`,
      grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
      requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
      scope: "https://www.googleapis.com/auth/cloud-platform",
      subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
      subjectToken: vercelToken,
    });
    const identity = await postJson(
      `${IAM_URL}/${serviceAccount}:generateIdToken`,
      { audience, includeEmail: true },
      federated.access_token
    );
    cached = { audience, token: identity.token, expiresAt: Date.now() + CACHE_MS };
  }
  return { "X-Serverless-Authorization": `Bearer ${cached.token}` };
}
