"use client";

import React from "react";
import Image from "next/image";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import LanguageSwitcher from "./LanguageSwitcher";
import { localePath, otherLocale, type Dictionary, type Locale } from "../i18n";

export default function Navigation({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["nav"];
}) {
  const toggleMenu = () => {
    document.querySelector(".hamburger")?.classList.toggle("active");
    document.querySelector(".links")?.classList.toggle("active");
    document.querySelector(".social-icons")?.classList.toggle("active");
  };

  return (
    <nav aria-label={dict.ariaLabel}>
      <div className="brand">
        <a href="#home" className="brand-link" aria-label={dict.homeAria}>
          <Image
            src="/custom-logo-as.png"
            alt={dict.logoAlt}
            width={50}
            height={50}
          />
        </a>
        <span>Alan Szuster</span>
        <div
          className="hamburger"
          role="button"
          tabIndex={0}
          aria-label={dict.toggleMenu}
          onClick={toggleMenu}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleMenu();
            }
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div className="links">
        <a href="#home">{dict.home}</a>
        <a href="#about">{dict.about}</a>
        <a href="#experience">{dict.experience}</a>
        <a href="#projects">{dict.projects}</a>
        <a href="#skills">{dict.skills}</a>
        <a href="#ai-playground">{dict.playground}</a>
      </div>
      <div className="social-icons">
        <a
          href="https://github.com/alanszuster"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.github}
        >
          <FaGithub aria-hidden="true" />
        </a>
        <a
          href="https://linkedin.com/in/alan-szuster"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.linkedin}
        >
          <FaLinkedin aria-hidden="true" />
        </a>
        <a href="mailto:alan@alanszuster.dev" aria-label={dict.email}>
          <FaEnvelope aria-hidden="true" />
        </a>
        <LanguageSwitcher
          href={localePath(otherLocale(lang), "/")}
          label={dict.switch.label}
          name={dict.switch.name}
          lang={dict.switch.lang}
        />
      </div>
    </nav>
  );
}
