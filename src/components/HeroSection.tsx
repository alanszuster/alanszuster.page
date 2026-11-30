import React from "react";
import Image from "next/image";
import { FaDownload } from "react-icons/fa";
import styles from "../styles/components/HeroSection.module.css";
import Typewriter from "./Typewriter";
import type { Dictionary } from "../i18n";

export default function HeroSection({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{dict.eyebrow}</p>
            <h1 className={styles.heroTitle}>Alan Szuster</h1>
            <p className={styles.heroSubtitle}>{dict.subtitle}</p>
            <div className={styles.terminal}>
              <span className={styles.prompt} aria-hidden="true">
                ~$
              </span>
              <Typewriter phrases={dict.typed} className={styles.typed} />
            </div>
            <p className={styles.heroDescription}>{dict.intro}</p>
            <p className={styles.heroDescription}>{dict.detail}</p>
            <div className={styles.heroActions}>
              <a
                href="/Alan-Szuster-CV.pdf"
                download
                className={styles.primaryAction}
              >
                <FaDownload aria-hidden="true" />
                {dict.downloadCv}
              </a>
              <a
                href="mailto:alan@alanszuster.dev"
                className={styles.secondaryAction}
              >
                {dict.contact}
              </a>
            </div>
          </div>
          <div className={styles.photoWrap}>
            <Image
              src="/alan.jpg"
              alt={dict.photoAlt}
              width={320}
              height={400}
              priority
              fetchPriority="high"
              className={styles.photo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
