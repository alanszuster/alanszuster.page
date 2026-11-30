import type { Locale } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { pl } from "./dictionaries/pl";

export type { Dictionary } from "./dictionaries/en";
export * from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, pl };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Fills {placeholders} in a dictionary string. */
export function format(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
