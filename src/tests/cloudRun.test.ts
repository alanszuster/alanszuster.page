/**
 * @jest-environment node
 */
import { clearIdTokenCache, cloudRunHeaders } from "../server/cloudRun";

const auth = { Authorization: "Bearer vercel.jwt" };
const ok = (body: unknown) => ({ ok: true, status: 200, json: async () => body });

describe("cloudRunHeaders", () => {
  const originalFetch = global.fetch;
  const env = { ...process.env };

  beforeEach(() => {
    clearIdTokenCache();
    process.env.GCP_WORKLOAD_IDENTITY_PROVIDER = "projects/1/locations/global/pool/providers/vercel";
    process.env.GCP_INVOKER_SERVICE_ACCOUNT = "caller@p.iam.gserviceaccount.com";
  });

  afterEach(() => {
    global.fetch = originalFetch;
    process.env = { ...env };
    jest.restoreAllMocks();
  });

  const exchange = () =>
    jest
      .fn()
      .mockResolvedValueOnce(ok({ access_token: "federated" }))
      .mockResolvedValueOnce(ok({ token: "google.id" }));

  it("adds nothing and calls nobody when it is not configured", async () => {
    delete process.env.GCP_WORKLOAD_IDENTITY_PROVIDER;
    const fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;

    expect(await cloudRunHeaders("https://api.example/x", auth)).toEqual({});
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("exchanges the Vercel token for an ID token of the service", async () => {
    const fetchMock = exchange();
    global.fetch = fetchMock as unknown as typeof fetch;

    const headers = await cloudRunHeaders("https://api.example/predict", auth);

    expect(headers).toEqual({ "X-Serverless-Authorization": "Bearer google.id" });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).subjectToken).toBe("vercel.jwt");
    expect(fetchMock.mock.calls[1][0]).toContain("caller@p.iam.gserviceaccount.com:generateIdToken");
    expect(fetchMock.mock.calls[1][1].headers.Authorization).toBe("Bearer federated");
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).audience).toBe("https://api.example");
  });

  it("reuses the ID token", async () => {
    const fetchMock = exchange();
    global.fetch = fetchMock as unknown as typeof fetch;

    await cloudRunHeaders("https://api.example/a", auth);
    await cloudRunHeaders("https://api.example/b", auth);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("fails loudly when Google refuses the exchange", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 403 }) as unknown as typeof fetch;

    await expect(cloudRunHeaders("https://api.example", auth)).rejects.toThrow("status 403");
  });
});
