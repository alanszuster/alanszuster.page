import { registerOTel } from "@vercel/otel";

// Next.js calls register() once per server instance. This is what sends the
// framework and route spans to Vercel Traces.
export function register() {
  registerOTel({ serviceName: process.env.VERCEL_PROJECT_NAME ?? "alanszuster-page" });
}
