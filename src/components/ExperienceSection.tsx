import React from "react";
import styles from "../styles/components/ExperienceSection.module.css";
import type { Dictionary } from "../i18n";

export default function ExperienceSection({
  dict,
}: {
  dict: Dictionary["experience"];
}) {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>{dict.title}</h2>
        </div>
        <ol className={styles.timeline}>
          {dict.roles.map((role) => (
            <li key={role.title} className={styles.role}>
              <div className={styles.roleHead}>
                <h3>{role.title}</h3>
                <span className={styles.period}>{role.period}</span>
              </div>
              <p className={styles.company}>{dict.company}</p>
              <p className={styles.summary}>{role.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
