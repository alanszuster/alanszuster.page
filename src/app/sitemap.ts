import type { MetadataRoute } from "next";

import { projects } from "../content/projects";
import { siteUrl } from "../content/site";
import { languageAlternates, localePath, locales } from "../i18n";

/** One entry per language, each listing all language versions (hreflang). */
function entries(
  path: string,
  priority: number
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([lang, p]) => [
      lang,
      `${siteUrl}${p === "/" ? "" : p}`,
    ])
  );
  return locales.map((lang) => {
    const p = localePath(lang, path);
    return {
      url: `${siteUrl}${p === "/" ? "" : p}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    };
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entries("/", 1),
    ...projects.flatMap((project) =>
      entries(`/projects/${project.slug}`, 0.7)
    ),
  ];
}
