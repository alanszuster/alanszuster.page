import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeroSection from "../../components/HeroSection";
import AboutSection from "../../components/AboutSection";
import AIPlaygroundSection from "../../components/AIPlaygroundSection";
import ExperienceSection from "../../components/ExperienceSection";
import Navigation from "../../components/Navigation";
import ProjectsSection from "../../components/ProjectsSection";
import ScrollEffects from "../../components/ScrollEffects";
import SkillsSection from "../../components/SkillsSection";
import { siteUrl, websiteId, personId } from "../../content/site";
import {
  getDictionary,
  hasLocale,
  languageAlternates,
  localePath,
} from "../../i18n";

type Params = { lang: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    alternates: {
      canonical: localePath(lang, "/"),
      languages: languageAlternates("/"),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}${localePath(lang, "/")}#profile`,
    url: `${siteUrl}${localePath(lang, "/")}`,
    name: dict.meta.title,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };

  return (
    <>
      <a href="#main" className="skip-link">
        {dict.nav.skipLink}
      </a>
      <Navigation lang={lang} dict={dict.nav} />
      <ScrollEffects />
      <main id="main">
        <HeroSection dict={dict.hero} />
        <AboutSection dict={dict.about} />
        <ExperienceSection dict={dict.experience} />
        <ProjectsSection lang={lang} dict={dict.projects} />
        <SkillsSection dict={dict.skills} />
        <AIPlaygroundSection dict={dict.playground} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePage).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
