"use client";

import { useEffect } from "react";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import HeroSection from "../components/HeroSection";
import AIPlaygroundSection from "../components/AIPlaygroundSection";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";

export default function HomePage() {
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    document.documentElement.classList.add("reveal");
    const navLinks = document.querySelectorAll("nav .links a");

    // Reveal a section as soon as any part of it is on screen. A ratio-based
    // threshold (e.g. 20%) never fires for sections taller than ~5x the
    // viewport, such as the project list on a phone, which then stay hidden.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          if (entry.target.getAttribute("id") === "ai-playground") {
            (entry.target as HTMLElement).style.setProperty(
              "--animation-delay",
              "0.3s"
            );
          }
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    // The active section is the one crossing a thin band in the middle of the
    // viewport. It drives the menu highlight and the #hash, and works the same
    // for short and very tall sections.
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          if (!id) return;

          navLinks.forEach((link) => link.classList.remove("active"));
          document
            .querySelector(`nav .links a[href="#${id}"]`)
            ?.classList.add("active");
          history.replaceState(null, "", `#${id}`);
        });
      },
      { threshold: 0, rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => {
      (section as HTMLElement).style.willChange = "transform, opacity";
      revealObserver.observe(section);
      spyObserver.observe(section);
    });

    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        // Close the mobile menu after choosing a section
        document.querySelector(".hamburger")?.classList.remove("active");
        document.querySelector(".links")?.classList.remove("active");
        document.querySelector(".social-icons")?.classList.remove("active");
        const targetId = link.getAttribute("href")?.substring(1);
        const targetSection = document.getElementById(targetId || "");
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      });
    });

    const nav = document.querySelector("nav");
    const handleScroll = () => {
      if (nav) {
        if (window.scrollY > 100) {
          nav.classList.add("scrolled");
        } else {
          nav.classList.remove("scrolled");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
      document.documentElement.classList.remove("reveal");
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => {
        (section as HTMLElement).style.willChange = "auto";
      });
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <nav aria-label="Main navigation">
        <div className="brand">
          <a href="#home" className="brand-link" aria-label="Go to home section">
            <Image
              src="/custom-logo-as.png"
              alt="AS Logo"
              width={50}
              height={50}
            />
          </a>
          <span>Alan Szuster</span>
          <div
            className="hamburger"
            role="button"
            tabIndex={0}
            aria-label="Toggle mobile menu"
            onClick={() => {
              const hamburger = document.querySelector(".hamburger");
              const links = document.querySelector(".links");
              const socialIcons = document.querySelector(".social-icons");

              hamburger?.classList.toggle("active");
              links?.classList.toggle("active");
              socialIcons?.classList.toggle("active");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const hamburger = document.querySelector(".hamburger");
                const links = document.querySelector(".links");
                const socialIcons = document.querySelector(".social-icons");

                hamburger?.classList.toggle("active");
                links?.classList.toggle("active");
                socialIcons?.classList.toggle("active");
              }
            }}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <div className="links">
          <a href="#home">Home</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#ai-playground">AI/ML Playground</a>
        </div>
        <div className="social-icons">
          <a
            href="https://github.com/alanszuster"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/alan-szuster"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
          <a href="mailto:alan@alanszuster.dev" aria-label="Email">
            <FaEnvelope aria-hidden="true" />
          </a>
        </div>
      </nav>
      <main id="main">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AIPlaygroundSection />
      </main>
    </>
  );
}
