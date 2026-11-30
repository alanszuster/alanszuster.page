"use client";

import { useEffect } from "react";

/**
 * Behaviour of the one-page layout, with no markup of its own: reveal sections
 * while scrolling, keep the menu highlight and the #hash in step with the
 * section being read, smooth-scroll the menu links, and style the nav once the
 * page is scrolled.
 */
export default function ScrollEffects() {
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

          navLinks.forEach((link) => {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
          });
          const current = document.querySelector(
            `nav .links a[href="#${id}"]`
          );
          current?.classList.add("active");
          current?.setAttribute("aria-current", "location");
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
    const onLinkClick = (e: Event) => {
      e.preventDefault();
      const link = e.currentTarget as HTMLAnchorElement;
      // Close the mobile menu after choosing a section
      document.querySelector(".hamburger")?.classList.remove("active");
      document.querySelector(".links")?.classList.remove("active");
      document.querySelector(".social-icons")?.classList.remove("active");
      const targetId = link.getAttribute("href")?.substring(1);
      const targetSection = document.getElementById(targetId || "");
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 70,
          behavior: "smooth",
        });
      }
    };
    smoothScrollLinks.forEach((link) =>
      link.addEventListener("click", onLinkClick)
    );

    const nav = document.querySelector("nav");
    const handleScroll = () => {
      nav?.classList.toggle("scrolled", window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
      document.documentElement.classList.remove("reveal");
      window.removeEventListener("scroll", handleScroll);
      smoothScrollLinks.forEach((link) =>
        link.removeEventListener("click", onLinkClick)
      );
      sections.forEach((section) => {
        (section as HTMLElement).style.willChange = "auto";
      });
    };
  }, []);

  return null;
}
