export type AccentTone = "blue" | "magenta" | "yellow" | "ink";

export const SITE = {
  name: "CANVASA",
  tagline: "One Brand For Every Canvas.",
  legalName: "CANVASA (a division of KNOWLASIUM Innovations Pvt. Ltd.)",
  description:
    "CANVASA is a full-service brand and digital agency uniting strategy, design, digital engineering, AI Automations, Performance & Growth Marketing, and Branding & Digital Marketing for ambitious businesses.",
  footerDescription:
    "CANVASA is a full-service brand and digital agency delivering AI Automations, Web & App Development, Performance & Growth Marketing, and Branding & Digital Marketing.",
  email: "contact@canvasa.in",
  phoneDisplay: "+91 95790 57085",
  phoneHref: "tel:+919579057085",
  website: "https://www.canvasa.in",
  address:
    "S-27, Second Floor, Bajaj Galaxy, Canal Road, Wadi Budruk, Nanded 431605, Maharashtra, India",
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      ariaLabel: "CANVASA on LinkedIn (opens in a new tab)",
      href: "https://www.linkedin.com/company/canvasa/",
    },
    {
      id: "instagram",
      label: "Instagram",
      ariaLabel: "CANVASA on Instagram (opens in a new tab)",
      href: "https://www.instagram.com/canvasa.official",
    },
    {
      id: "x",
      label: "X",
      ariaLabel: "CANVASA on X (opens in a new tab)",
      href: "https://x.com/Canvasa_",
    },
    {
      id: "threads",
      label: "Threads",
      ariaLabel: "CANVASA on Threads (opens in a new tab)",
      href: "https://www.threads.com/@canvasa.official",
    },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/internships", label: "Internships" },
  { href: "/affiliate", label: "Affiliate" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Capabilities Portfolio" },
  { href: "/internships", label: "Internship Cohort" },
  { href: "/affiliate", label: "Affiliate Program" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Request a Quote" },
] as const;

export const MARQUEE_SERVICES = [
  { label: "AI Automations", href: "/services#ai-automations" },
  { label: "Vernacular Voice AI", href: "/services#ai-automations" },
  { label: "Enterprise RAG", href: "/services#ai-automations" },
  { label: "Web & App Development", href: "/services#web-app-development" },
  { label: "Custom SaaS Platforms", href: "/services#web-app-development" },
  { label: "WhatsApp & ONDC Commerce", href: "/services#web-app-development" },
  {
    label: "Performance & Growth Marketing",
    href: "/services#performance-growth-marketing",
  },
  { label: "Paid Media & CRO", href: "/services#performance-growth-marketing" },
  {
    label: "Branding & Digital Marketing",
    href: "/services#branding-digital-marketing",
  },
  {
    label: "GEO & Editorial SEO",
    href: "/services#branding-digital-marketing",
  },
  { label: "QA Testing & Audits", href: "/services#web-app-development" },
] as const;

export interface ServiceSubArea {
  title: string;
  description: string;
  deliverables: string[];
}

export interface ServicePillar {
  id: string;
  title: string;
  shortTitle: string;
  areaCount: string;
  accent: AccentTone;
  icon: "cpu" | "code" | "trending" | "sparkles";
  summary: string;
  subAreas: ServiceSubArea[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "ai-automations",
    title: "AI Automations",
    shortTitle: "AI Automations",
    areaCount: "5 Areas",
    accent: "blue",
    icon: "cpu",
    summary:
      "Conversational & vernacular voice AI, multi-agent orchestration, private enterprise RAG, ERP/workflow automation, and managed LLMOps.",
    subAreas: [
      {
        title: "Conversational & Vernacular Voice AI",
        description:
          "Inbound and outbound multilingual voice agents supporting Hindi, Marathi, English, and regional dialects for support, booking, and qualification.",
        deliverables: [
          "Sub-second voice pipelines",
          "CRM & telephony integration",
          "Live call transfer & transcripts",
        ],
      },
      {
        title: "Multi-Agent Orchestration",
        description:
          "Autonomous agent teams that coordinate research, lead triage, ticketing, and cross-system execution with human-in-the-loop guardrails.",
        deliverables: [
          "Tool-calling agent workflows",
          "Approval & escalation gates",
          "Audit trails & telemetry",
        ],
      },
      {
        title: "Private Enterprise RAG & Copilots",
        description:
          "Secure retrieval-augmented knowledge assistants indexed over internal SOPs, PDFs, databases, and customer history with strict access control.",
        deliverables: [
          "Hybrid vector + keyword search",
          "Role-based access controls",
          "Citation-grounded answers",
        ],
      },
      {
        title: "Finance, ERP & Workflow Automation",
        description:
          "End-to-end document extraction, invoice reconciliation, Tally/Zoho/SAP syncing, and automated operations pipelines.",
        deliverables: [
          "OCR & invoice parsing",
          "ERP/CRM bi-directional sync",
          "Automated reporting alerts",
        ],
      },
      {
        title: "Managed LLMOps & Evaluation",
        description:
          "Continuous prompt evaluation, latency & token cost optimization, hallucination guardrails, and model routing in production.",
        deliverables: [
          "Automated eval suites",
          "Cost & latency dashboards",
          "Model fallback & safety filters",
        ],
      },
    ],
  },
  {
    id: "web-app-development",
    title: "Web & App Development",
    shortTitle: "Web & Apps",
    areaCount: "7 Areas",
    accent: "magenta",
    icon: "code",
    summary:
      "Native/cross-platform & vertical mobile apps, custom web & SaaS platforms, WhatsApp/ONDC commerce, product UI/UX, DevOps, and compliance.",
    subAreas: [
      {
        title: "Native & Cross-Platform Mobile Apps",
        description:
          "High-performance iOS and Android apps built with Flutter, React Native, or native stacks tailored for consumer and field operations.",
        deliverables: [
          "iOS & Android store releases",
          "Offline-first & GPS tracking",
          "Push notifications & deep links",
        ],
      },
      {
        title: "Pre-Architected Vertical Templates",
        description:
          "Customizable industry-ready app and web blueprints for food delivery, real estate, healthcare, retail, and logistics.",
        deliverables: [
          "Rapid brand customization",
          "Admin & partner dashboards",
          "Payment & logistics APIs",
        ],
      },
      {
        title: "Custom Web & Multi-Tenant SaaS Platforms",
        description:
          "Scalable Next.js, React, and Node/Python web applications with RBAC, subscription billing, analytics, and API ecosystems.",
        deliverables: [
          "Modern responsive frontends",
          "Multi-tenant cloud backends",
          "Subscription & webhook billing",
        ],
      },
      {
        title: "WhatsApp Mini-Apps & ONDC Commerce",
        description:
          "Conversational storefronts with in-chat catalogs, appointment booking, instant UPI checkout, and ONDC seller/buyer network integration.",
        deliverables: [
          "WhatsApp Business API flows",
          "Instant UPI & Razorpay links",
          "ONDC catalog & order nodes",
        ],
      },
      {
        title: "Product UI/UX & Design Systems",
        description:
          "User research, interactive Figma prototypes, accessibility-first component libraries, and conversion-focused interfaces.",
        deliverables: [
          "Clickable Figma prototypes",
          "Tokenized design systems",
          "WCAG accessibility reviews",
        ],
      },
      {
        title: "QA Testing, Security & Performance Audits",
        description:
          "Automated end-to-end testing, load testing, Core Web Vitals optimization, and pre-launch security hardening.",
        deliverables: [
          "Playwright/Cypress test suites",
          "API & load stress reports",
          "OWASP & Core Web Vitals audit",
        ],
      },
      {
        title: "Cloud DevOps & Compliance",
        description:
          "CI/CD pipelines, containerized cloud infrastructure on AWS/GCP/Vercel, observability, and data privacy readiness.",
        deliverables: [
          "Zero-downtime CI/CD",
          "Docker/Kubernetes setups",
          "Monitoring, backups & DPDP alignment",
        ],
      },
    ],
  },
  {
    id: "performance-growth-marketing",
    title: "Performance & Growth Marketing",
    shortTitle: "Growth Marketing",
    areaCount: "7 Areas",
    accent: "yellow",
    icon: "trending",
    summary:
      "Paid media/PPC, Q-Commerce & marketplace scaling, CRO & server-side tracking, ASO, direct-response execution, and growth analytics.",
    subAreas: [
      {
        title: "Paid Media & Full-Funnel PPC",
        description:
          "ROI-driven acquisition campaigns across Google Search, Shopping, YouTube, Meta, and LinkedIn with disciplined bid and budget management.",
        deliverables: [
          "Account architecture & scaling",
          "Creative testing matrices",
          "Weekly ROAS & CAC reporting",
        ],
      },
      {
        title: "Q-Commerce & Marketplace Scaling",
        description:
          "Performance advertising and catalog optimization across Blinkit, Zepto, Swiggy Instamart, Amazon, and Flipkart.",
        deliverables: [
          "Keyword & share-of-shelf bids",
          "Listing & A+ content optimization",
          "Inventory-aware ad pacing",
        ],
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        description:
          "Landing page experiments, checkout friction removal, heatmaps, and A/B testing engineered to lift conversion rates.",
        deliverables: [
          "Funnel drop-off diagnostics",
          "High-converting landing pages",
          "Structured A/B test roadmaps",
        ],
      },
      {
        title: "Server-Side Tracking & Attribution",
        description:
          "Accurate first-party data pipelines using Meta CAPI, Google Enhanced Conversions, GA4 server-side tagging, and CRM attribution.",
        deliverables: [
          "Server-side GTM & CAPI",
          "Offline conversion syncing",
          "Multi-touch attribution views",
        ],
      },
      {
        title: "App Store Optimization (ASO)",
        description:
          "Keyword ranking, visual store assets, rating velocity workflows, and install-to-activation funnel improvements.",
        deliverables: [
          "Play Store & App Store metadata",
          "Screenshot & preview testing",
          "Organic install growth tracking",
        ],
      },
      {
        title: "Direct-Response Lifecycle & Retention",
        description:
          "Automated WhatsApp, email, and SMS journeys for cart recovery, onboarding, repeat purchase, and win-back.",
        deliverables: [
          "Segmented CRM automations",
          "WhatsApp broadcast & drip flows",
          "Cohort LTV optimization",
        ],
      },
      {
        title: "Growth Analytics & Executive Dashboards",
        description:
          "Unified Looker Studio and BI dashboards connecting ad spend, pipeline, unit economics, and blended MER in real time.",
        deliverables: [
          "Live blended MER & CAC views",
          "Cohort retention reporting",
          "Weekly growth sprint reviews",
        ],
      },
    ],
  },
  {
    id: "branding-digital-marketing",
    title: "Branding & Digital Marketing",
    shortTitle: "Branding & SEO",
    areaCount: "8 Areas",
    accent: "ink",
    icon: "sparkles",
    summary:
      "Brand & sonic identity, graphic/packaging/3D design, organic SMM, traditional & AI SEO (GEO/pSEO), video/AI avatar production, and influencer/UGC/ORM.",
    subAreas: [
      {
        title: "Brand Strategy & Visual Identity",
        description:
          "Positioning, naming, logos, typography, color systems, and comprehensive brand guidelines built to stand out across every medium.",
        deliverables: [
          "Brand positioning playbook",
          "Logo suite & visual system",
          "Digital & print brand book",
        ],
      },
      {
        title: "Sonic Identity & Brand Voice",
        description:
          "Distinctive audio logos, voice guidelines, and messaging frameworks that make your brand instantly recognizable.",
        deliverables: [
          "Audio mnemonic & jingle assets",
          "Tone-of-voice copy guide",
          "Tagline & narrative pillars",
        ],
      },
      {
        title: "Graphic, Packaging & 3D Design",
        description:
          "Retail-ready packaging, pitch decks, campaign key visuals, and photorealistic 3D product renders.",
        deliverables: [
          "Print-ready packaging dielines",
          "3D product & packshot renders",
          "Sales & investor decks",
        ],
      },
      {
        title: "Organic Social Media Management (SMM)",
        description:
          "Editorial calendars, platform-native storytelling, reels, carousels, and active community engagement across Instagram, LinkedIn, and X.",
        deliverables: [
          "Monthly content calendars",
          "Reels, carousels & static kits",
          "Community & DM playbooks",
        ],
      },
      {
        title: "Traditional & AI SEO (GEO / pSEO)",
        description:
          "Technical SEO, programmatic SEO architectures, and Generative Engine Optimization so your brand ranks on Google and AI answer engines.",
        deliverables: [
          "Technical & schema audits",
          "Programmatic & editorial SEO",
          "AI citation & GEO optimization",
        ],
      },
      {
        title: "Studio Video & AI Avatar Production",
        description:
          "Commercial edits, product explainers, motion graphics, and scalable multilingual AI presenter videos.",
        deliverables: [
          "Brand films & ad creatives",
          "Motion graphics & UI demos",
          "Multilingual AI avatar reels",
        ],
      },
      {
        title: "Influencer & UGC Creator Campaigns",
        description:
          "Creator sourcing, brief scripting, authentic user-generated video ads, and creator whitelisting for paid amplification.",
        deliverables: [
          "Vetted creator shortlists",
          "Hook-tested UGC ad scripts",
          "Usage rights & performance wrap",
        ],
      },
      {
        title: "Online Reputation Management (ORM)",
        description:
          "Proactive review generation, Google Business Profile optimization, sentiment monitoring, and brand trust building.",
        deliverables: [
          "Review & rating workflows",
          "Local SEO & GBP optimization",
          "Crisis & response playbooks",
        ],
      },
    ],
  },
];

export const WHY_CANVASA_CARDS = [
  {
    title: "AI that takes the busywork",
    description:
      "Vernacular voice agents, RAG copilots and finance and ERP workflows that free your team to focus.",
    accent: "blue" as AccentTone,
  },
  {
    title: "Built to scale",
    description:
      "Custom SaaS, vertical web and mobile templates, WhatsApp mini-apps and ONDC nodes, built full-stack.",
    accent: "magenta" as AccentTone,
  },
  {
    title: "Growth you can measure",
    description:
      "Paid media, Q-Commerce ads, server-side tracking and CRO, tuned to what actually converts.",
    accent: "yellow" as AccentTone,
  },
  {
    title: "A brand people remember",
    description:
      "Identity design, SEO, editorial content, studio video and UGC, working together as one system.",
    accent: "ink" as AccentTone,
  },
];

export interface PortfolioBlueprint {
  id: string;
  category: "Mobile App Template" | "Vertical Web Portal" | "Commerce & AI Solution";
  subtitle: string;
  title: string;
  accent: AccentTone;
  badges?: string[];
  image?: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export const TECH_ECOSYSTEM = [
  "Next.js & React",
  "Flutter & Native",
  "LLM & Voice AI",
  "WhatsApp Business API",
  "ONDC Network",
  "Meta CAPI & GA4",
  "Q-Commerce Ads",
  "AWS & DevOps",
] as const;

export const PORTFOLIO_BLUEPRINTS: PortfolioBlueprint[] = [
  {
    id: "tpl-food-cafe-delivery",
    category: "Mobile App Template",
    subtitle: "Mobile App Template",
    title: "Food & Café Delivery",
    accent: "blue",
    badges: ["Foodi", "FoodieGo", "CafeNest"],
    image: "/images/blueprint-food.jpg",
    description:
      "Pre-architected and customizable food and café ordering and delivery mobile app templates featuring live rider GPS tracking.",
    features: [
      "Live Rider GPS Tracking",
      "Customizable Menu & Cart",
      "Order Status Updates",
    ],
    featured: true,
  },
  {
    id: "tpl-real-estate",
    category: "Vertical Web Portal",
    subtitle: "Vertical Web Portal",
    title: "Real Estate",
    accent: "magenta",
    badges: ["Findora"],
    image: "/images/blueprint-realestate.jpg",
    description:
      "Property discovery portal engineered for buy, rent, commercial, and plot search/filtering alongside verified listings and virtual tours.",
    features: [
      "Buy / Rent / Commercial / Plots",
      "Verified Listings",
      "Virtual Property Tours",
    ],
    featured: true,
  },
  {
    id: "tpl-conversational-commerce",
    category: "Commerce & AI Solution",
    subtitle: "WhatsApp Mini-Apps & In-Chat Checkout",
    title: "Conversational Commerce",
    accent: "yellow",
    image: "/images/blueprint-commerce.jpg",
    description:
      "Native product catalogs, automated appointment/seat booking, and instant UPI checkout built directly inside WhatsApp via the WhatsApp Business API.",
    features: [
      "In-Chat Catalogs",
      "Appointment / Seat Booking",
      "Instant UPI Checkout",
    ],
    featured: true,
  },
  {
    id: "tpl-ondc-commerce",
    category: "Commerce & AI Solution",
    subtitle: "Open Network Storefront",
    title: "ONDC Seller & Retail Node",
    accent: "ink",
    badges: ["ONDC Ready"],
    description:
      "Full-stack ONDC integration blueprint connecting regional retail, D2C brands, and hyperlocal merchants to national buyer apps.",
    features: [
      "Catalog & Inventory Sync",
      "Logistics & Settlement Flows",
      "Merchant Operations Panel",
    ],
  },
  {
    id: "tpl-healthcare-clinic",
    category: "Mobile App Template",
    subtitle: "Mobile App Template",
    title: "Healthcare & Clinic Booking",
    accent: "blue",
    badges: ["CareSlot", "MedBridge"],
    description:
      "Patient scheduling, doctor discovery, teleconsultation, and digital prescription workflows built for clinics and multi-specialty practices.",
    features: [
      "Doctor Slot Scheduling",
      "WhatsApp Reminders",
      "Digital Records & Billing",
    ],
  },
  {
    id: "tpl-edtech-lms",
    category: "Vertical Web Portal",
    subtitle: "Vertical Web Portal",
    title: "EdTech & Cohort LMS",
    accent: "magenta",
    badges: ["LearnCanvas"],
    description:
      "Interactive learning portal with cohort management, live session scheduling, assessments, certificates, and student progress dashboards.",
    features: [
      "Cohort & Mentor Tracks",
      "Quizzes & Assignments",
      "Verified Certificates",
    ],
  },
  {
    id: "tpl-voice-ai-desk",
    category: "Commerce & AI Solution",
    subtitle: "Vernacular AI Solution Blueprint",
    title: "Multilingual Voice AI Desk",
    accent: "yellow",
    badges: ["Hindi", "Marathi", "English"],
    description:
      "24/7 inbound and outbound voice agent architecture that answers queries, books appointments, qualifies leads, and logs notes directly to your CRM.",
    features: [
      "Natural Vernacular Speech",
      "CRM & Calendar Sync",
      "Warm Human Handoff",
    ],
  },
  {
    id: "tpl-enterprise-rag",
    category: "Commerce & AI Solution",
    subtitle: "Private Knowledge Copilot",
    title: "Enterprise RAG Assistant",
    accent: "ink",
    badges: ["Private Cloud"],
    description:
      "Internal AI workspace grounded in company SOPs, contracts, product specs, and ERP data with citation links and role-based permissions.",
    features: [
      "Cited Source Answers",
      "Role-Based Access Control",
      "Slack / Web / WhatsApp UI",
    ],
  },
];

export const INTERNSHIP_TRACKS = [
  {
    title: "Web & App Development",
    accent: "blue" as AccentTone,
    skills: ["Next.js / React", "Flutter / React Native", "APIs & Databases"],
    description:
      "Build production interfaces, vertical templates, and full-stack modules alongside senior engineers.",
  },
  {
    title: "AI & Automation",
    accent: "magenta" as AccentTone,
    skills: ["LLM Workflows", "RAG Pipelines", "Voice & Agent Systems"],
    description:
      "Design prompt evaluations, multi-agent automations, and vernacular voice integrations for real business workflows.",
  },
  {
    title: "Quality Assurance (QA)",
    accent: "yellow" as AccentTone,
    skills: ["Manual & Exploratory", "Playwright Automation", "API & Performance"],
    description:
      "Own release quality, write automated test cases, and audit accessibility, responsiveness, and edge cases.",
  },
  {
    title: "Program Management",
    accent: "ink" as AccentTone,
    skills: ["Sprint Planning", "Client Coordination", "Delivery Tracking"],
    description:
      "Coordinate cross-functional delivery across engineering, design, and growth teams from kickoff to launch.",
  },
  {
    title: "Business Development",
    accent: "blue" as AccentTone,
    skills: ["Outbound Strategy", "Discovery Calls", "Proposal Scoping"],
    description:
      "Work directly with agency leads on B2B outreach, client scoping, and partnership growth.",
  },
  {
    title: "Operations & Growth",
    accent: "magenta" as AccentTone,
    skills: ["Digital Campaigns", "Content & SEO", "Analytics & Reporting"],
    description:
      "Support agency operations, performance campaigns, editorial calendars, and executive reporting.",
  },
];
