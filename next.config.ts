import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const isDev = process.env.NODE_ENV !== "production";

// Content Security Policy tuned to what the site loads:
// - Font Awesome is bundled from npm (same-origin CSS + webfonts)
// - Vercel Analytics and Speed Insights (same-origin /_vercel/insights and
//   /_vercel/speed-insights, debug script on va.vercel-scripts.com)
// - Next.js needs inline scripts/styles for hydration (no nonce setup), and eval in dev
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://va.vercel-scripts.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Optimal configuration for Vercel deployment
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // The whole stylesheet is under 10 KB. Inlining it removes the two
    // render-blocking CSS requests, so the first paint no longer waits for them.
    inlineCss: true,
  },
  images: {
    domains: [],
    formats: ["image/webp", "image/avif"],
  },
  // Optimize for production
  compiler: {
    // Keep error and warn: the API routes log upstream failures with them, and
    // removing them left Vercel Runtime Logs empty.
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
  output: "standalone", // Required for Vercel App Router
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

// withBotId adds the rewrites that let the BotID challenge script reach Vercel.
export default withBotId(nextConfig);
