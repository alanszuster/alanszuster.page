import React from "react";
import styles from "../styles/components/AboutSection.module.css";
import type { Dictionary } from "../i18n";

export default function AboutSection({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>{dict.title}</h2>
        </div>
        <div className={styles.card}>
          {dict.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === 0 ? styles.lead : styles.text}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
