import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../../styles/components/ProjectPage.module.css";
import { getProject, projects } from "../../../content/projects";
import { siteName, siteUrl } from "../../../content/site";

type Params = { slug: string };

// Only the slugs listed in generateStaticParams exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} | ${siteName}`;
  const path = `/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `${siteUrl}${path}`,
      siteName,
      locale: "en_US",
      title,
      description: project.summary,
      authors: [siteName],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `${siteUrl}/projects/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteUrl}/#projects`,
          },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.summary,
        url,
        codeRepositoryUrl: `https://github.com/${project.repo}`,
        author: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <nav aria-label="Main navigation">
        <div className="brand">
          <Link href="/" className="brand-link" aria-label="Go to home page">
            <Image
              src="/custom-logo-as.png"
              alt="AS Logo"
              width={50}
              height={50}
            />
          </Link>
          <span>Alan Szuster</span>
        </div>
        <Link href="/#projects" className={styles.navBack}>
          ← All projects
        </Link>
      </nav>

      <main className={styles.page}>
        <article className="container">
          <p className={styles.crumbs}>
            <Link href="/">Home</Link> / <Link href="/#projects">Projects</Link>
          </p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lead}>{project.summary}</p>

          <ul className={styles.stack} aria-label="Tech stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            {project.links.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primary}
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href} className={styles.secondary}>
                  {link.label}
                </Link>
              ),
            )}
          </div>

          <h2 className={styles.heading}>About the project</h2>
          {project.description.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}

          <h2 className={styles.heading}>Highlights</h2>
          <ul className={styles.highlights}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className={styles.footerLink}>
            <Link href="/#projects">← Back to all projects</Link>
          </p>
        </article>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
