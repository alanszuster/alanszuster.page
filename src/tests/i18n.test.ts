/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { proxy } from "../proxy";
import {
  format,
  getDictionary,
  hasLocale,
  languageAlternates,
  localePath,
  otherLocale,
} from "../i18n";

/** Keys of an object, recursively (array items are compared by position). */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, shape(v)])
    );
  return typeof value;
}

describe("dictionaries", () => {
  it("have the same structure in every language", () => {
    const en = getDictionary("en");
    const pl = getDictionary("pl");
    // Same keys everywhere, and the same number of items in each list.
    expect(Object.keys(pl.projects.items)).toEqual(Object.keys(en.projects.items));
    expect(pl.projects.work).toHaveLength(en.projects.work.length);
    expect(pl.experience.roles).toHaveLength(en.experience.roles.length);
    expect(pl.playground.facts).toHaveLength(en.playground.facts.length);
    expect(pl.playground.how).toHaveLength(en.playground.how.length);
    expect(Object.keys(pl.playground.health).sort()).toEqual(
      Object.keys(en.playground.health).sort()
    );
    // Maps keyed by status or health code may differ on purpose (Polish
    // translates the API's 400 message, English shows the API's own).
    const comparable = (d: typeof en) => ({
      ...d,
      projects: null,
      playground: {
        ...d.playground,
        health: null,
        errors: { ...d.playground.errors, byStatus: null },
      },
    });
    expect(shape(comparable(pl))).toEqual(shape(comparable(en)));
  });

  it("never leave a text empty", () => {
    const empty: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string") {
        if (value.trim() === "") empty.push(path);
      } else if (Array.isArray(value)) {
        value.forEach((v, i) => walk(v, `${path}[${i}]`));
      } else if (value && typeof value === "object") {
        Object.entries(value).forEach(([k, v]) => walk(v, `${path}.${k}`));
      }
    };
    (["en", "pl"] as const).forEach((l) => walk(getDictionary(l), l));
    expect(empty).toEqual([]);
  });

  it("use Polish for Polish and no English leftovers in the main texts", () => {
    const pl = getDictionary("pl");
    expect(pl.nav.home).toBe("Strona główna");
    expect(pl.meta.description).not.toBe(getDictionary("en").meta.description);
    expect(pl.hero.intro).not.toBe(getDictionary("en").hero.intro);
  });
});

describe("language helpers", () => {
  it("recognises the supported languages", () => {
    expect(hasLocale("en")).toBe(true);
    expect(hasLocale("pl")).toBe(true);
    expect(hasLocale("de")).toBe(false);
  });

  it("puts a prefix on every language except the default", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("pl", "/")).toBe("/pl");
    expect(localePath("en", "/projects/x")).toBe("/projects/x");
    expect(localePath("pl", "/projects/x")).toBe("/pl/projects/x");
    expect(localePath("pl", "/#projects")).toBe("/pl#projects");
    expect(localePath("en", "/#projects")).toBe("/#projects");
  });

  it("builds hreflang alternates with an x-default", () => {
    expect(languageAlternates("/projects/x")).toEqual({
      en: "/projects/x",
      pl: "/pl/projects/x",
      "x-default": "/projects/x",
    });
  });

  it("finds the other language and fills placeholders", () => {
    expect(otherLocale("en")).toBe("pl");
    expect(otherLocale("pl")).toBe("en");
    expect(format("Read {title} now", { title: "X" })).toBe("Read X now");
  });
});

describe("proxy", () => {
  const run = (path: string) =>
    proxy(new NextRequest(`https://www.alanszuster.dev${path}`));

  it("serves English from /en internally without exposing it", () => {
    const home = run("/");
    expect(home.headers.get("x-middleware-rewrite")).toContain("/en");
    expect(new URL(home.headers.get("x-middleware-rewrite")!).pathname).toBe("/en");

    const project = run("/projects/doodleai");
    expect(new URL(project.headers.get("x-middleware-rewrite")!).pathname).toBe(
      "/en/projects/doodleai"
    );
  });

  it("redirects /en URLs to the clean ones", () => {
    const res = run("/en/projects/doodleai");
    expect(res.status).toBe(308);
    expect(new URL(res.headers.get("location")!).pathname).toBe("/projects/doodleai");
    expect(new URL(run("/en").headers.get("location")!).pathname).toBe("/");
  });

  it("leaves Polish URLs alone", () => {
    expect(run("/pl").headers.get("x-middleware-next")).toBe("1");
    expect(run("/pl/projects/doodleai").headers.get("x-middleware-next")).toBe("1");
  });

  it("lets BotID's UUID paths and social images through untouched", () => {
    const botid =
      "/149e9513-01fa-4fb0-aad4-566afd725d1b/2d206a39-8ed7-437e-a3be-862e0f06eea3/a-4-a/c.js";
    expect(run(botid).headers.get("x-middleware-next")).toBe("1");
    expect(run("/pl/opengraph-image").headers.get("x-middleware-next")).toBe("1");
    expect(run("/en/opengraph-image").headers.get("x-middleware-next")).toBe("1");
    expect(run("/en/projects/doodleai/opengraph-image").headers.get("x-middleware-next")).toBe("1");
    // The unprefixed address still works, by rewriting to the English one.
    expect(new URL(run("/opengraph-image").headers.get("x-middleware-rewrite")!).pathname).toBe("/en/opengraph-image");
  });

  it("does not run for the API, Next internals or files", () => {
    const matcher = new RegExp(
      "^" +
        "/((?!api|_next|_vercel|.*\\..*).*)".replace(/\\\\/g, "\\") +
        "$"
    );
    ["/api/predict", "/_next/static/x.js", "/favicon.ico", "/sitemap.xml", "/_vercel/insights/script.js"].forEach(
      (p) => expect(matcher.test(p)).toBe(false)
    );
    ["/", "/pl", "/projects/doodleai", "/pl/projects/doodleai"].forEach((p) =>
      expect(matcher.test(p)).toBe(true)
    );
  });
});
