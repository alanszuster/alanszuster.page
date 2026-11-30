export const locales = ["en", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Path of a page in a language. The default language has no prefix
 * ("/projects/x"), the others do ("/pl/projects/x"). A hash is kept:
 * "/#projects" becomes "/pl#projects".
 */
export function localePath(lang: Locale, path = "/"): string {
  if (lang === defaultLocale) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** hreflang alternates for a page, relative to metadataBase. */
export function languageAlternates(path = "/"): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
    "x-default": localePath(defaultLocale, path),
  };
}

export function otherLocale(lang: Locale): Locale {
  return lang === "en" ? "pl" : "en";
}
