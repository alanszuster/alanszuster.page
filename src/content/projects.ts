import { getDictionary, type Locale } from "../i18n";

/**
 * Language-independent data of the projects that have their own page. The
 * texts (title, summary, description, highlights, link labels) live in the
 * dictionaries, under projects.items[slug].
 */
export type ProjectLink = {
  /** Key of the label in the dictionary's linkLabels. */
  kind: string;
  href: string;
  /** Internal links get the language prefix; external ones open in a new tab. */
  external?: boolean;
};

export type Project = {
  slug: string;
  repo: string;
  stack: string[];
  links: ProjectLink[];
};

export type LocalizedProject = Project & {
  title: string;
  summary: string;
  description: string[];
  highlights: string[];
  linkLabels: Record<string, string>;
};

export const projects: Project[] = [
  {
    slug: "doodleai",
    repo: "alanszuster/doodleai",
    stack: [
      "Python",
      "Flask",
      "ONNX Runtime",
      "TensorFlow / Keras",
      "Docker",
      "GitHub Actions",
      "Hugging Face Spaces",
      "Kaggle",
    ],
    links: [
      {
        kind: "github",
        href: "https://github.com/alanszuster/doodleai",
        external: true,
      },
      { kind: "live", href: "/#ai-playground" },
    ],
  },
  {
    slug: "portfolio",
    repo: "alanszuster/alanszuster.page",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "Jest",
      "Vercel",
      "GitHub Actions",
    ],
    links: [
      {
        kind: "github",
        href: "https://github.com/alanszuster/alanszuster.page",
        external: true,
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** A project with its texts in the given language, or undefined. */
export function getLocalizedProject(
  lang: Locale,
  slug: string
): LocalizedProject | undefined {
  const project = getProject(slug);
  const text = getDictionary(lang).projects.items[slug];
  return project && text ? { ...project, ...text } : undefined;
}
