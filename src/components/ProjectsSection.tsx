import React from "react";
import Link from "next/link";
import SpotlightList from "./SpotlightList";
import styles from "../styles/components/ProjectsSection.module.css";
import { projects } from "../content/projects";
import { format, localePath, type Dictionary, type Locale } from "../i18n";

type Card = {
  key: string;
  title: string;
  summary: string;
  tags: string[];
  /** Set when the project has its own page. */
  href?: string;
};

export default function ProjectsSection({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["projects"];
}) {
  const cards: Card[] = [
    ...dict.work.map((p) => ({
      key: p.title,
      title: p.title,
      summary: p.summary,
      tags: p.tags,
    })),
    ...projects.flatMap((p) => {
      const text = dict.items[p.slug];
      return text
        ? [
            {
              key: p.slug,
              title: text.title,
              summary: text.summary,
              tags: p.stack.slice(0, 4),
              href: localePath(lang, `/projects/${p.slug}`),
            },
          ]
        : [];
    }),
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>{dict.title}</h2>
          <p className={styles.lead}>{dict.lead}</p>
        </div>

        <SpotlightList className={styles.grid}>
          {cards.map((card) => (
            <li key={card.key} className={styles.card} data-spotlight>
              <h3 className={styles.cardTitle}>
                {card.href ? (
                  <Link href={card.href} className={styles.cardLink}>
                    {card.title}
                  </Link>
                ) : (
                  card.title
                )}
              </h3>
              <p className={styles.cardText}>{card.summary}</p>
              <ul className={styles.tags}>
                {card.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {card.href ? (
                <Link
                  href={card.href}
                  className={styles.more}
                  aria-label={format(dict.readMoreAria, { title: card.title })}
                >
                  {dict.readMore}
                </Link>
              ) : null}
            </li>
          ))}
        </SpotlightList>
      </div>
    </section>
  );
}
