import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import "../styles/globals.css";
import { Analytics } from "@vercel/analytics/next";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alanszuster.dev";

const siteName = "Alan Szuster";
const siteTitle = "Alan Szuster - Site Reliability Engineer";
// Keep under ~160 characters so search results don't truncate it.
const siteDescription =
  "Site Reliability Engineer working across cloud, platform and AI engineering: production Kubernetes on GKE and AKS, GCP and Azure, Terraform, AI agents.";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: siteName,
      jobTitle: "Site Reliability Engineer",
      description: siteDescription,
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
        "Machine Learning",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: siteName,
      url: siteUrl,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: siteTitle,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0f141b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  keywords: [
    "Alan Szuster",
    "Site Reliability Engineer",
    "SRE",
    "Kubernetes",
    "GKE",
    "AKS",
    "Google Cloud",
    "Azure",
    "Terraform",
    "DevOps",
    "Platform Engineering",
    "AI agents",
  ],
  alternates: { canonical: "/" },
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
    url: siteUrl,
    siteName,
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    firstName: "Alan",
    lastName: "Szuster",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
      "CR9W_Vt8n1-Oz9vw6ElyULPW_MZStHytmS76HV_HewQ",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAnalyticsEnabled =
    process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS === "true";

  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {isAnalyticsEnabled ? <Analytics /> : null}
      </body>
    </html>
  );
}
