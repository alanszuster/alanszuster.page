export type WorkProject = {
  title: string;
  summary: string;
  tags: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
  /** Internal links use next/link, external ones open in a new tab. */
  external?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  /** One sentence, used on the card and as the page's meta description (max 160 characters). */
  summary: string;
  description: string[];
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  repo: string;
};

export const workProjects: WorkProject[] = [
  {
    title: "OpenShift to GKE migration",
    summary:
      "Contributed to migrating 300+ production applications from OpenShift to GKE Autopilot in Sweden, including a new landing zone, network infrastructure, database integrations and a fully rebuilt CI/CD pipeline.",
    tags: ["GKE Autopilot", "Migration", "CI/CD", "Networking"],
  },
  {
    title: "On-prem data center migration to Azure VMware Solution",
    summary:
      "Contributed to moving about 700 virtual machines and their databases from an on-premises data center to Azure VMware Solution (AVS).",
    tags: ["Azure", "AVS", "Migration"],
  },
  {
    title: "Agentic AI Fashion Trendbook",
    summary:
      "Designed and built an agentic AI solution for fashion trend forecasting in the textile department. It collects and analyses online and social media data, identifies fashion seasons and generates trend reports for designers, available in a web app backed by Azure Blob Storage.",
    tags: ["Agentic AI", "Azure"],
  },
  {
    title: "Internal agentic cloud AI assistant",
    summary:
      "Designed and built an internal agentic AI assistant for engineering workflows. It combines multiple skills, tools and MCP servers to automate team tasks.",
    tags: ["Agentic AI", "MCP"],
  },
  {
    title: "AI/ML workloads deployment, Auki-Labs",
    summary:
      "Contributed to deploying AI/ML workloads in Salling Group's GKE environment: GPU workloads, infrastructure configuration, CI/CD pipelines, networking, WAF and a Redis cluster.",
    tags: ["GKE", "GPU", "WAF", "Redis"],
  },
  {
    title: "Automated AlloyDB scaling",
    summary:
      "Built automated vertical and horizontal scaling for AlloyDB based on CPU and memory metrics, for dynamic resource adjustment and more efficient use of infrastructure.",
    tags: ["AlloyDB", "Google Cloud", "Automation"],
  },
  {
    title: "Cloud networking and hybrid connectivity",
    summary:
      "Worked on network architecture across GCP and Azure: VPC/VNet design, routing, load balancing and secure connectivity between cloud and on-premises environments.",
    tags: ["GCP", "Azure", "VPC / VNet"],
  },
  {
    title: "GKE and AKS platform engineering",
    summary:
      "Kubernetes platforms on Google Cloud and Azure: cluster management, provisioning, workload deployments, networking, CI/CD integrations and automation, on GKE Autopilot, GKE Standard and AKS.",
    tags: ["GKE", "AKS", "Kubernetes"],
  },
];

export const projects: Project[] = [
  {
    slug: "doodleai",
    title: "DoodleAI: sketch recognition API",
    summary:
      "A CNN that recognises hand-drawn sketches in 120 categories, served as an API. 92% top-1 accuracy. It powers the AI Playground on this site.",
    description: [
      "DoodleAI is a REST API that recognises hand-drawn sketches. A convolutional neural network trained on Google's Quick, Draw! dataset classifies a drawing into one of 120 categories and returns the top three guesses.",
      "It powers the AI Playground on this site. The browser crops and redraws your sketch to match the training data, and the site's API routes call DoodleAI server-side, so credentials never reach the browser.",
      "The model was trained on a free Kaggle GPU (T4 x2) and is served with ONNX Runtime from a Flask app in Docker, deployed to Hugging Face Spaces by GitHub Actions.",
    ],
    highlights: [
      "92.09% top-1 and 98.41% top-3 accuracy on 120,000 held-out drawings (1,000 per class).",
      "Probability calibration cut the expected calibration error from 0.0656 to 0.0194.",
      "A training pipeline with experiment records and a gate that decides which model reaches production.",
      "Authentication and per-IP rate limiting on every endpoint except the public health probe.",
    ],
    stack: [
      "Python",
      "Flask",
      "ONNX Runtime",
      "TensorFlow / Keras",
      "Docker",
      "GitHub Actions",
      "Hugging Face Spaces",
      "Kaggle",
    ],
    repo: "alanszuster/doodleai",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/alanszuster/doodleai",
        external: true,
      },
      { label: "Try it live", href: "/#ai-playground" },
    ],
  },
  {
    slug: "portfolio",
    title: "This website",
    summary:
      "A Next.js portfolio with a live AI playground, bot protection and a CI pipeline that deploys to Vercel.",
    description: [
      "This site is a Next.js app written in TypeScript. Besides the usual sections it hosts a live AI playground: you draw on a canvas and a model guesses what it is.",
      "The playground talks to the site's own API routes, which call DoodleAI server-side with short-lived tokens issued by Vercel, so there is no shared secret to store or leak.",
      "Pages are server-rendered, so search engines see the full content without running JavaScript. Metadata, structured data, the sitemap and the web manifest are generated by Next.js.",
    ],
    highlights: [
      "Rate limiting and bot detection at the edge, input validation in the API routes.",
      "GitHub Actions runs lint, type check, tests and a dependency audit on every change, and main deploys to Vercel.",
      "Strict security headers, including a Content Security Policy.",
      "Jest and React Testing Library tests for components and API routes.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "Jest",
      "Vercel",
      "GitHub Actions",
    ],
    repo: "alanszuster/alanszuster.page",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/alanszuster/alanszuster.page",
        external: true,
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
