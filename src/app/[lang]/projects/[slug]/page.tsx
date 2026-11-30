import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LanguageSwitcher from "../../../../components/LanguageSwitcher";
import styles from "../../../../styles/components/ProjectPage.module.css";
import {
  getLocalizedProject,
  projects,
} from "../../../../content/projects";
import {
  personId,
  siteName,
  siteUrl,
} from "../../../../content/site";
import {
  getDictionary,
  hasLocale,
  languageAlternates,
  localePath,
  otherLocale,
} from "../../../../i18n";

type Params = { lang: string; slug: string };

export function generateStaticParams(): Omit<Params, "lang">[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getLocalizedProject(lang, slug);
  if (!project) return {};

  const dict = getDictionary(lang);
  const title = `${project.title} | ${siteName}`;
  const path = `/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: localePath(lang, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "article",
      url: `${siteUrl}${localePath(lang, path)}`,
      siteName,
      locale: dict.meta.ogLocale,
      alternateLocale: getDictionary(otherLocale(lang)).meta.ogLocale,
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
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const project = getLocalizedProject(lang, slug);
  if (!project) notFound();

  const dict = getDictionary(lang);
  const t = dict.projectPage;
  const home = localePath(lang, "/");
  const projectsHome = localePath(lang, "/#projects");
  const url = `${siteUrl}${localePath(lang, `/projects/${project.slug}`)}`;
  const other = otherLocale(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.crumbHome,
            item: `${siteUrl}${home}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.crumbProjects,
            item: `${siteUrl}${projectsHome}`,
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
        author: { "@id": personId },
        inLanguage: lang,
      },
    ],
  };

  return (
    <>
      <nav className="nav-simple" aria-label={dict.nav.ariaLabel}>
        <div className="brand">
          <Link href={home} className="brand-link" aria-label={t.homeAria}>
            <Image
              src="/custom-logo-as.png"
              alt={dict.nav.logoAlt}
              width={50}
              height={50}
            />
          </Link>
          <span>Alan Szuster</span>
        </div>
        <div className={styles.navActions}>
          <Link href={projectsHome} className={styles.navBack}>
            {t.allProjects}
          </Link>
          <LanguageSwitcher
            href={localePath(other, `/projects/${project.slug}`)}
            label={dict.nav.switch.label}
            name={dict.nav.switch.name}
            lang={dict.nav.switch.lang}
          />
        </div>
      </nav>

      <main className={styles.page}>
        <article className="container">
          <p className={styles.crumbs}>
            <Link href={home}>{t.crumbHome}</Link> /{" "}
            <Link href={projectsHome}>{t.crumbProjects}</Link>
          </p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lead}>{project.summary}</p>

          <ul className={styles.stack} aria-label={t.stackLabel}>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            {project.links.map((link, index) => {
              const label = project.linkLabels[link.kind] ?? link.kind;
              return link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={index === 0 ? styles.primary : styles.secondary}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={localePath(lang, link.href)}
                  className={index === 0 ? styles.primary : styles.secondary}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <h2 className={styles.heading}>{t.about}</h2>
          {project.description.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}

          <h2 className={styles.heading}>{t.highlights}</h2>
          <ul className={styles.highlights}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className={styles.footerLink}>
            <Link href={projectsHome}>{t.back}</Link>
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
