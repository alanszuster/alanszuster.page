import type { NextApiRequest } from "next";
import {
  fetchUpstream,
  getOidcToken,
  getUpstreamUrl,
  upstreamAuthHeaders,
} from "../server/upstream";

const req = (headers: Record<string, string | string[]> = {}) =>
  ({ headers } as unknown as NextApiRequest);

const ENV_KEYS = [
  "AI_APP_ENDPOINT",
  "VERCEL",
  "VERCEL_OIDC_TOKEN",
] as const;

describe("upstream auth helpers", () => {
  const saved: Record<string, string | undefined> = {};

  beforeEach(() => {
    ENV_KEYS.forEach((key) => {
      saved[key] = process.env[key];
      delete process.env[key];
    });
  });

  afterEach(() => {
    ENV_KEYS.forEach((key) => {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    });
  });

  it("returns the endpoint only when it is configured", () => {
    expect(getUpstreamUrl()).toBeUndefined();
    process.env.AI_APP_ENDPOINT = "https://api.example";
    expect(getUpstreamUrl()).toBe("https://api.example");
  });

  it("uses the Vercel OIDC token header as a Bearer token", () => {
    const headers = upstreamAuthHeaders(req({ "x-vercel-oidc-token": "jwt.value" }));
    expect(headers).toEqual({ Authorization: "Bearer jwt.value" });
  });

  it("takes the first value when the header is repeated", () => {
    expect(getOidcToken(req({ "x-vercel-oidc-token": ["first", "second"] }))).toBe("first");
  });

  it("falls back to VERCEL_OIDC_TOKEN only outside Vercel (local development)", () => {
    process.env.VERCEL_OIDC_TOKEN = "local.dev.token";
    expect(getOidcToken(req())).toBe("local.dev.token");

    process.env.VERCEL = "1";
    expect(getOidcToken(req())).toBeUndefined();
  });

  it("prefers the request header over the environment variable", () => {
    process.env.VERCEL_OIDC_TOKEN = "env.token";
    expect(getOidcToken(req({ "x-vercel-oidc-token": "header.token" }))).toBe("header.token");
  });

  it("never sends a static API key, even if the old variable is still set", () => {
    process.env.AI_APP_TOKEN = "legacy";
    const headers = upstreamAuthHeaders(req({ "x-vercel-oidc-token": "jwt.value" }));
    expect(headers).toEqual({ Authorization: "Bearer jwt.value" });
    delete process.env.AI_APP_TOKEN;
  });

  it("returns null when no credential is available", () => {
    expect(upstreamAuthHeaders(req())).toBeNull();
  });
});

describe("fetchUpstream", () => {
  const originalFetch = global.fetch;
  const timeout = () => Object.assign(new Error("timeout"), { name: "TimeoutError" });
  const answer = (status: number) => ({ ok: status < 300, status, json: async () => ({}) });
  const options = { timeoutsMs: [1000, 2000], slowMs: 4000 };
  let warn: jest.SpyInstance;

  beforeEach(() => {
    warn = jest.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("sends a request id and one timeout per attempt, and stays quiet when all is well", async () => {
    const fetchMock = jest.fn().mockResolvedValue(answer(200));
    global.fetch = fetchMock as unknown as typeof fetch;

    const call = await fetchUpstream("GET /x", "https://api.example/x", { headers: { A: "b" } }, options);

    expect(call.attempts).toBe(1);
    expect(call.response.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers).toEqual({ A: "b", "X-Request-ID": call.requestId });
    expect(call.requestId).toMatch(/^[A-Za-z0-9._-]{1,64}$/); // what the API accepts as an id
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(warn).not.toHaveBeenCalled();
  });

  it("retries a stalled attempt once, on the same request id, and logs it", async () => {
    const fetchMock = jest.fn().mockRejectedValueOnce(timeout()).mockResolvedValueOnce(answer(200));
    global.fetch = fetchMock as unknown as typeof fetch;

    const call = await fetchUpstream("GET /x", "https://api.example/x", {}, options);

    expect(call.attempts).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const ids = fetchMock.mock.calls.map(([, init]) => init.headers["X-Request-ID"]);
    expect(ids[0]).toBe(ids[1]);
    const lines = warn.mock.calls.map(([line]) => String(line)).join("\n");
    expect(lines).toContain(`request_id=${call.requestId}`);
    expect(lines).toContain("failed=TimeoutError");
    expect(lines).toContain("retrying");
  });

  it("retries a gateway failure (502/504) but not a real answer from the API", async () => {
    for (const status of [502, 504]) {
      global.fetch = jest.fn().mockResolvedValueOnce(answer(status)).mockResolvedValueOnce(answer(200)) as unknown as typeof fetch;
      expect((await fetchUpstream("x", "https://api.example", {}, options)).attempts).toBe(2);
    }
    for (const status of [401, 429, 500, 503]) {
      const fetchMock = jest.fn().mockResolvedValue(answer(status));
      global.fetch = fetchMock as unknown as typeof fetch;
      const call = await fetchUpstream("x", "https://api.example", {}, options);
      expect(call.attempts).toBe(1);
      expect(call.response.status).toBe(status);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    }
  });

  it("hands back a last-attempt gateway status and throws the last error", async () => {
    global.fetch = jest.fn().mockResolvedValue(answer(504)) as unknown as typeof fetch;
    expect((await fetchUpstream("x", "https://api.example", {}, options)).response.status).toBe(504);

    global.fetch = jest.fn().mockRejectedValue(timeout()) as unknown as typeof fetch;
    await expect(fetchUpstream("x", "https://api.example", {}, options)).rejects.toMatchObject({
      name: "TimeoutError",
    });
  });

  it("logs a call that succeeded but was slow", async () => {
    global.fetch = jest.fn().mockResolvedValue(answer(200)) as unknown as typeof fetch;
    jest.spyOn(Date, "now").mockReturnValueOnce(0).mockReturnValueOnce(0).mockReturnValue(5000);

    const call = await fetchUpstream("x", "https://api.example", {}, options);

    expect(call.elapsedMs).toBeGreaterThanOrEqual(4000);
    expect(String(warn.mock.calls[0][0])).toContain("total_ms=");
  });
});
