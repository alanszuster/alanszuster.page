import React from "react";
import Link from "next/link";
import styles from "../styles/components/ProjectsSection.module.css";
import { projects, workProjects } from "../content/projects";

type Card = {
  key: string;
  title: string;
  summary: string;
  tags: string[];
  /** Set when the project has its own page. */
  href?: string;
};

const cards: Card[] = [
  ...workProjects.map((p) => ({
    key: p.title,
    title: p.title,
    summary: p.summary,
    tags: p.tags,
  })),
  ...projects.map((p) => ({
    key: p.slug,
    title: p.title,
    summary: p.summary,
    tags: p.stack.slice(0, 4),
    href: `/projects/${p.slug}`,
  })),
];

export default function ProjectsSection() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          <p className={styles.lead}>
            Selected projects from my work and my own time.
          </p>
        </div>

        <ul className={styles.grid}>
          {cards.map((card) => (
            <li key={card.key} className={styles.card}>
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
                  aria-label={`Read more about ${card.title}`}
                >
                  Read more →
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
