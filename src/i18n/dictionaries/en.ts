export type ProjectText = {
  title: string;
  summary: string;
  description: string[];
  highlights: string[];
  /** Labels of the project's links, keyed by the link's `kind`. */
  linkLabels: Record<string, string>;
};

export const en = {
  meta: {
    title: "Alan Szuster - Site Reliability Engineer",
    // Keep under ~160 characters so search results don't truncate it.
    description:
      "Site Reliability Engineer working across cloud, platform and AI engineering: production Kubernetes on GKE and AKS, GCP and Azure, Terraform, AI agents.",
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
    ogLocale: "en_US",
  },
  nav: {
    ariaLabel: "Main navigation",
    skipLink: "Skip to content",
    homeAria: "Go to home section",
    logoAlt: "AS Logo",
    toggleMenu: "Toggle mobile menu",
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    playground: "AI/ML Playground",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    /** The link to the other language. */
    switch: { label: "PL", name: "Polski", lang: "pl" },
  },
  hero: {
    eyebrow:
      "Cloud • Platform • DevOps • AIOps • Software Engineering • AI Engineering",
    subtitle: "Site Reliability Engineer",
    // Typed out one after another in the terminal line under the title.
    typed: [
      "Kubernetes on GKE & AKS",
      "Terraform & IaC",
      "AI agents & MCP",
      "GPU workloads & LLMs",
      "Platform engineering",
    ],
    intro:
      "Working on cloud infrastructure and platform engineering across GCP and Azure, focusing on Kubernetes, container orchestration, Infrastructure as Code, CI/CD automation, and cloud-native environments.",
    detail:
      "Designing, maintaining, and improving infrastructure, automating workflows, and developing tools and solutions using Python, Terraform, JavaScript, Node.js, TypeScript, and Bash. Working across both infrastructure and development aspects of AI/ML, including GPU workloads, LLMs, Machine Learning, and Agentic AI solutions.",
    downloadCv: "Download CV",
    contact: "Get in touch",
    photoAlt: "Portrait of Alan Szuster",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I'm a Cloud & AI Engineer working across cloud infrastructure, platform engineering, automation, and modern AI technologies, including Agentic AI, LLMs, and Machine Learning.",
      "My day-to-day work involves designing and maintaining cloud environments, Infrastructure as Code (IaC), developing automation, and coding solutions to real-world engineering challenges. I also work on exploring and developing AI-driven solutions, integrating LLMs and AI agents into practical workflows, and experimenting with new approaches to automation, intelligent systems, and AI-powered applications.",
    ],
  },
  experience: {
    title: "Experience",
    company: "Salling Group A/S",
    roles: [
      {
        title: "Site Reliability Engineer",
        period: "May 2024 — Present",
        summary:
          "Running production Kubernetes and cloud platforms on GCP and Azure, plus AI agents and ML workloads.",
      },
      {
        title: "ServiceNow Developer",
        period: "Dec 2022 — May 2024",
        summary:
          "Developed and integrated the ServiceNow platform: ITSM and custom apps.",
      },
      {
        title: "IT Operator",
        period: "Jan 2022 — Nov 2022",
        summary:
          "First-line support for business applications used across retail.",
      },
    ],
  },
  projects: {
    title: "Projects",
    lead: "Selected projects from my work and my own time.",
    readMore: "Read more →",
    readMoreAria: "Read more about {title}",
    work: [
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
    ] as { title: string; summary: string; tags: string[] }[],
    items: {
      doodleai: {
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
        linkLabels: { github: "View on GitHub", live: "Try it live" },
      },
      portfolio: {
        title: "This website",
        summary:
          "A Next.js portfolio with a live AI playground, bot protection and a CI pipeline that deploys to Vercel.",
        description: [
          "This site is a Next.js app written in TypeScript. Besides the usual sections it hosts a live AI playground: you draw on a canvas and a model guesses what it is.",
          "The playground talks to the site's own API routes, which call DoodleAI server-side with short-lived tokens issued by Vercel, so there is no shared secret to store or leak.",
          "Pages are server-rendered, so search engines see the full content without running JavaScript. Metadata, structured data, the sitemap and the web manifest are generated by Next.js. The site is available in English and Polish.",
        ],
        highlights: [
          "Rate limiting and bot detection at the edge, input validation in the API routes.",
          "GitHub Actions runs lint, type check, tests and a dependency audit on every change, and main deploys to Vercel.",
          "Strict security headers, including a Content Security Policy.",
          "Jest and React Testing Library tests for components and API routes.",
        ],
        linkLabels: { github: "View on GitHub" },
      },
    } as Record<string, ProjectText>,
  },
  projectPage: {
    homeAria: "Go to home page",
    allProjects: "← All projects",
    crumbHome: "Home",
    crumbProjects: "Projects",
    stackLabel: "Tech stack",
    about: "About the project",
    highlights: "Highlights",
    back: "← Back to all projects",
    type: "Project",
  },
  skills: {
    title: "Skills",
    lead: "The stack I use daily across platform, cloud and AI workloads.",
  },
  notFound: {
    title: "Page Not Found",
    text: "The page you're looking for doesn't exist.",
    redirecting: "Redirecting to home page in 3 seconds...",
    goHome: "Go Home Now",
  },
  playground: {
    title: "AI Playground",
    subtitle: "Draw a sketch and let the model classify it.",
    aboutIntro: "This is a live demo of",
    aboutLink: "doodleai",
    aboutRest:
      ", my own sketch-recognition project. A custom convolutional neural network, trained on Google's Quick Draw! dataset, recognises 120 hand-drawn categories and returns its top three guesses with confidence scores.",
    facts: [
      "Python + TensorFlow",
      "Custom CNN",
      "REST API with OIDC auth and rate limiting",
      "Docker",
      "Hosted on Hugging Face Spaces",
    ],
    note: "Your drawing goes through this site's server to the model API, so no API credentials ever reach your browser. The demo is rate limited, so give it a moment between predictions.",
    apiStatus: "API status:",
    health: {
      healthy: "healthy",
      unhealthy: "unhealthy",
      notReachable: "not reachable",
      auth_failed: "API is reachable, but authentication failed",
      model_unavailable: "API is reachable, but the model is not loaded",
      unreachable: "API is not reachable",
      misconfigured: "API is not configured",
    } as Record<string, string>,
    canvasLabel: "Drawing area. Draw with a mouse, finger or stylus.",
    undo: "Undo",
    clear: "Clear",
    predict: "Predict Draw",
    predicting: "Predicting…",
    getClasses: "Get Known Classes",
    getRandom: "Get Random Class",
    slowNotice:
      "Waking up the model, the first prediction can take a little longer…",
    topGuesses: "Top guesses",
    lowConfidence:
      "Not very sure about this one. Try one simple object, drawn large, with a continuous line.",
    knownClasses: "Known Classes:",
    tryToDraw: "Try to draw:",
    hit: "Nailed it! The model recognised it.",
    close: "Close! It was in the model's top three.",
    miss: "Not this time. Clear and try again.",
    errorLabel: "Error:",
    you: "You",
    errors: {
      drawFirst: "Draw something first before predicting.",
      connect: "Failed to connect to the server",
      timeout: "The model took too long to respond. Please try again.",
      byStatus: {
        429: "Too many tries in a short time. Give it a minute and try again.",
        403: "Your browser could not be verified. Reload the page and try again.",
        504: "The model took too long to respond. Please try again.",
      } as Record<number, string>,
      generic: "An error occurred",
      /** Show the API's own message for other statuses (e.g. "Invalid image data"). */
      preferApiMessage: true,
    },
    log: {
      title: "Request log",
      note: "Your browser's own requests only. No server logs.",
      empty: "Waiting for the first request…",
    },
    howTitle: "How to use:",
    how: [
      "Draw one simple object on the canvas with your mouse, finger or stylus",
      'Click "Predict Draw" to let AI analyze your artwork',
      "Your sketch is automatically cropped, centred and scaled to match the training data before it is sent",
      'Use "Get Known Classes" to see all available drawing categories',
      'Use "Get Random Class" for a drawing challenge: the model tells you if it got it',
      'Click "Clear" to start over',
    ],
  },
};

export type Dictionary = typeof en;
