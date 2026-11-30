import manifest from "../app/manifest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { metadata, viewport } from "../app/layout";

jest.mock("next/font/google", () => ({
  Manrope: () => ({ variable: "" }),
  Sora: () => ({ variable: "" }),
}));
jest.mock("@vercel/analytics/next", () => ({ Analytics: () => null }));
jest.mock("../styles/globals.css", () => ({}), { virtual: true });

describe("SEO", () => {
  it("describes the page within search-snippet length", () => {
    expect(metadata.description).toBeTruthy();
    expect((metadata.description as string).length).toBeLessThanOrEqual(160);
  });

  it("is indexable with a canonical URL", () => {
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("sets a theme color for browsers", () => {
    expect(viewport.themeColor).toBe("#0f141b");
  });

  it("points robots.txt at the sitemap and hides the API", () => {
    const r = robots();
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(r.rules).toMatchObject({ allow: "/", disallow: "/api/" });
  });

  it("lists the home page in the sitemap", () => {
    expect(sitemap().map((e) => e.url)).toHaveLength(1);
  });

  it("ships a web app manifest with 192px and 512px icons", () => {
    const sizes = (manifest().icons ?? []).map((i) => i.sizes);
    expect(sizes).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  });
});
