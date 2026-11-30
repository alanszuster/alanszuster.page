/**
 * @jest-environment node
 */
import manifest from "../app/manifest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { generateMetadata, viewport } from "../app/[lang]/layout";
import { generateMetadata as homeMetadata } from "../app/[lang]/page";
import { locales } from "../i18n";

jest.mock("next/font/google", () => ({
  Manrope: () => ({ variable: "" }),
  Sora: () => ({ variable: "" }),
}));
jest.mock("@vercel/analytics/next", () => ({ Analytics: () => null }));
jest.mock("../styles/globals.css", () => ({}), { virtual: true });

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

describe.each(locales)("SEO metadata (%s)", (lang) => {
  it("describes the page within search-snippet length", async () => {
    const metadata = await generateMetadata(params(lang));
    expect(metadata.description).toBeTruthy();
    expect((metadata.description as string).length).toBeLessThanOrEqual(160);
  });

  it("is indexable", async () => {
    const metadata = await generateMetadata(params(lang));
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
  });

  it("has a canonical URL for this language and hreflang alternates", async () => {
    const metadata = await homeMetadata(params(lang));
    expect(metadata.alternates?.canonical).toBe(lang === "en" ? "/" : "/pl");
    expect(metadata.alternates?.languages).toEqual({
      en: "/",
      pl: "/pl",
      "x-default": "/",
    });
  });

  it("sets the Open Graph locale", async () => {
    const metadata = await generateMetadata(params(lang));
    expect(metadata.openGraph).toMatchObject({
      locale: lang === "en" ? "en_US" : "pl_PL",
    });
  });
});

describe("SEO", () => {
  it("sets a theme color for browsers", () => {
    expect(viewport.themeColor).toBe("#0f141b");
  });

  it("points robots.txt at the sitemap and hides the API", () => {
    const r = robots();
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(r.rules).toMatchObject({ allow: "/", disallow: "/api/" });
  });

  it("lists the home page in both languages, each pointing at the other", () => {
    const entries = sitemap();
    const en = entries.find((e) => e.url.endsWith("alanszuster.dev"));
    const pl = entries.find((e) => e.url.endsWith("/pl"));
    expect(en).toBeDefined();
    expect(pl).toBeDefined();
    expect(en!.alternates?.languages).toMatchObject({
      pl: expect.stringMatching(/\/pl$/),
    });
  });

  it("ships a web app manifest with 192px and 512px icons", () => {
    const sizes = (manifest().icons ?? []).map((i) => i.sizes);
    expect(sizes).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  });
});
