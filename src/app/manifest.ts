import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alan Szuster - Site Reliability Engineer",
    short_name: "Alan Szuster",
    description:
      "Portfolio of Alan Szuster: cloud, platform and AI engineering. Kubernetes, GCP, Azure, Terraform, AI agents, LLMs and ML.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f141b",
    theme_color: "#0f141b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
