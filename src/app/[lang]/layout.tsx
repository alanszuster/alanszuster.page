import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import "../../styles/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { personId, siteName, siteUrl, websiteId } from "../../content/site";
import {
  getDictionary,
  hasLocale,
  localePath,
  locales,
  otherLocale,
} from "../../i18n";

// latin-ext carries the Polish letters (ą ć ę ł ń ó ś ź ż). The browser only
// downloads that file when a page actually uses one of them.
const bodyFont = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

const displayFont = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

type Params = { lang: string };

export function generateStaticParams(): Params[] {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0f141b",
  colorScheme: "dark",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const { title, description } = dict.meta;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    keywords: dict.meta.keywords,
    // The canonical URL and the hreflang alternates are set by each page.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "profile",
      url: `${siteUrl}${localePath(lang, "/")}`,
      siteName,
      locale: dict.meta.ogLocale,
      alternateLocale: getDictionary(otherLocale(lang)).meta.ogLocale,
      title,
      description,
      firstName: "Alan",
      lastName: "Szuster",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    // Set these in Vercel to verify the site in Google Search Console / Bing
    // Webmaster Tools (HTML-tag method). Omitted from the page when unset.
    verification: {
      google:
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
        "fTpi5bugBinI4yP47G21B79XVyrM9hpwbfUgjEMK8r0",
      other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const isAnalyticsEnabled =
    process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS === "true";

  // The same person and website, described on every page in every language.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteName,
        jobTitle: "Site Reliability Engineer",
        description: dict.meta.description,
        url: siteUrl,
        image: `${siteUrl}/alan.jpg`,
        email: "mailto:alan@alanszuster.dev",
        worksFor: { "@type": "Organization", name: "Salling Group A/S" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Szczecin",
          addressCountry: "PL",
        },
        sameAs: [
          "https://github.com/alanszuster",
          "https://linkedin.com/in/alan-szuster",
        ],
        knowsAbout: [
          "Kubernetes",
          "Google Cloud Platform",
          "Microsoft Azure",
          "Terraform",
          "Site Reliability Engineering",
          "Agentic AI",
          "Large Language Models",
          "Machine Learning",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url: siteUrl,
        inLanguage: [...locales],
        publisher: { "@id": personId },
      },
    ],
  };

  return (
    <html lang={lang}>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        {isAnalyticsEnabled ? <Analytics /> : null}
        {isAnalyticsEnabled ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
