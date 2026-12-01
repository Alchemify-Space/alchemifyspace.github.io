import {
  Code2,
  Smartphone,
  Server,
  ShoppingCart,
  Sparkles,
  Cloud,
  PenTool,
  Boxes,
  type LucideIcon,
} from "lucide-react";

export interface ServiceStage {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  icon: LucideIcon;
  name: string;
  short: string;
  eyebrow: string;
  heroTitle: string;
  heroText: string;
  deliverables: string[];
  tech: string[];
  stages: ServiceStage[];
  relatedProducts: { name: string; text: string; href: string }[];
}

const defaultStages: ServiceStage[] = [
  { title: "Discover", text: "A short call and a technical audit. We agree scope, budget and timeline in writing." },
  { title: "Design", text: "Flows, wireframes and pixel-perfect UI, validated before a line of code is written." },
  { title: "Build", text: "Two-week sprints, code reviews, automated tests and a staging link you can open any day." },
  { title: "Launch", text: "Zero-downtime deploy, performance and security hardening, plus handover docs." },
];

export const services: Service[] = [
  {
    slug: "web-development",
    icon: Code2,
    name: "Web Development",
    short: "High-performance websites, SaaS platforms and web portals built with modern frameworks.",
    eyebrow: "Web development",
    heroTitle: "Web apps and websites built to scale.",
    heroText:
      "From marketing sites to full SaaS platforms, we build fast, accessible web products with Next.js, React and modern backends, engineered for traffic and easy to maintain.",
    deliverables: [
      "Responsive websites and landing pages that convert",
      "SaaS platforms with billing, auth and dashboards",
      "Web portals and internal admin tools",
      "Headless CMS and content integrations",
      "Core Web Vitals and accessibility tuned",
      "SEO-ready structure and metadata",
    ],
    tech: ["Next.js", "React", "Vue.js", "Tailwind CSS", "Node.js", "Laravel", "PHP", "WordPress"],
    stages: defaultStages,
    relatedProducts: [
      { name: "Glamio owner admin", text: "A Next.js admin panel for a booking platform.", href: "/products/" },
    ],
  },
  {
    slug: "mobile-development",
    icon: Smartphone,
    name: "Mobile App Development",
    short: "Native and cross-platform iOS and Android apps from one codebase.",
    eyebrow: "Mobile development",
    heroTitle: "iOS and Android apps, one codebase.",
    heroText:
      "We ship polished mobile apps with Flutter and React Native, or native Swift and Kotlin when you need it. App Store and Google Play release handled end to end.",
    deliverables: [
      "New apps from your designs to store release",
      "Cross-platform Flutter and React Native builds",
      "Native iOS (Swift) and Android (Kotlin) apps",
      "Offline sync and background services",
      "Push notifications and deep linking",
      "Store submission and review handling",
    ],
    tech: ["Flutter", "Dart", "React Native", "iOS", "Android", "Ionic", "Firebase"],
    stages: defaultStages,
    relatedProducts: [
      { name: "Glamio", text: "Flutter salon and barber booking app, live on CodeCanyon.", href: "/products/" },
      { name: "WarrantIQ", text: "Warranty and receipt tracker on Google Play.", href: "/apps/warrantiq/" },
    ],
  },
  {
    slug: "backend-development",
    icon: Server,
    name: "Backend & API Development",
    short: "Secure APIs, databases and server logic that hold your product up.",
    eyebrow: "Backend development",
    heroTitle: "Backends and APIs that stay up.",
    heroText:
      "We design databases, REST and GraphQL APIs, auth and server logic with security built in, on Supabase, Firebase or a custom stack.",
    deliverables: [
      "REST and GraphQL API design and build",
      "Database schema with row-level security",
      "Authentication and authorisation",
      "Third-party and payment gateway integrations",
      "Server functions and background jobs",
      "Caching, rate limiting and monitoring",
    ],
    tech: ["Node.js", "Express.js", "Laravel", "Supabase", "Firebase", "Postgres", "GraphQL"],
    stages: defaultStages,
    relatedProducts: [
      { name: "Glamio backend", text: "Supabase Postgres with row-level security.", href: "/products/" },
    ],
  },
  {
    slug: "ecommerce-development",
    icon: ShoppingCart,
    name: "Ecommerce Development",
    short: "Online stores and marketplaces with payments, inventory and admin.",
    eyebrow: "Ecommerce development",
    heroTitle: "Stores and marketplaces that sell.",
    heroText:
      "We build online stores, multi-vendor marketplaces and custom commerce platforms with payments, inventory and order management built in.",
    deliverables: [
      "Custom and Shopify / WooCommerce stores",
      "Multi-vendor marketplace platforms",
      "Payment gateway integration (Stripe, PayPal)",
      "Inventory, orders and invoicing",
      "Cart, checkout and conversion tuning",
      "Admin dashboards for daily operations",
    ],
    tech: ["Shopify", "WooCommerce", "Laravel", "Next.js", "Stripe", "PayPal", "Flutter"],
    stages: defaultStages,
    relatedProducts: [
      { name: "Glamio", text: "Booking and payments engine you can brand.", href: "/products/" },
    ],
  },
  {
    slug: "ai-ml",
    icon: Sparkles,
    name: "AI & Machine Learning",
    short: "AI assistants, smart search and automation added to your product.",
    eyebrow: "AI and machine learning",
    heroTitle: "AI features that earn their place.",
    heroText:
      "We add one useful AI feature at a time: support assistants, natural-language search, content tools and workflow automation, with fixed scope and cost controls.",
    deliverables: [
      "AI support assistants grounded on your content",
      "Natural-language search and booking",
      "On-device and server-side ML features",
      "Content generation inside admin panels",
      "Workflow and document automation",
      "Usage tracking and monthly cost controls",
    ],
    tech: ["Claude", "OpenAI", "On-device ML", "RAG", "Python", "Supabase", "Edge Functions"],
    stages: defaultStages,
    relatedProducts: [
      { name: "AI features", text: "Fixed-scope AI packages for existing apps.", href: "/ai-features/" },
    ],
  },
  {
    slug: "devops-cloud",
    icon: Cloud,
    name: "Cloud & DevOps",
    short: "Cloud infrastructure, CI/CD and monitoring that keep releases boring.",
    eyebrow: "Cloud and DevOps",
    heroTitle: "Ship on infrastructure you trust.",
    heroText:
      "We set up cloud infrastructure, automated CI/CD pipelines and monitoring so every release is repeatable and every outage is visible early.",
    deliverables: [
      "Cloud setup on AWS, Azure or Supabase",
      "CI/CD pipelines and automated deploys",
      "Docker and Kubernetes orchestration",
      "Infrastructure as code with Terraform",
      "Monitoring, logging and alerting",
      "Cost and performance optimisation",
    ],
    tech: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Supabase"],
    stages: defaultStages,
    relatedProducts: [],
  },
  {
    slug: "ui-ux-design",
    icon: PenTool,
    name: "UI/UX & Product Design",
    short: "Research, wireframes and design systems that make software obvious.",
    eyebrow: "UI/UX and product design",
    heroTitle: "Design that makes software simple.",
    heroText:
      "We turn requirements into flows, wireframes and pixel-perfect UI, validated with prototypes and delivered as a design system your developers can build from.",
    deliverables: [
      "User research and journey mapping",
      "Wireframes and interactive Figma prototypes",
      "Pixel-perfect UI for web and mobile",
      "Reusable component design systems",
      "Usability testing and iteration",
      "Developer-ready specs and handoff",
    ],
    tech: ["Figma", "Design systems", "Prototyping", "Accessibility", "Tailwind CSS"],
    stages: defaultStages,
    relatedProducts: [],
  },
  {
    slug: "custom-software",
    icon: Boxes,
    name: "Custom Software",
    short: "Tailor-made CRM, ERP and SaaS platforms for your exact workflow.",
    eyebrow: "Custom software",
    heroTitle: "Software shaped to your business.",
    heroText:
      "When off-the-shelf does not fit, we build custom CRM, ERP and SaaS platforms around your process, plus rescue and maintenance for software you already run.",
    deliverables: [
      "Custom CRM and ERP platforms",
      "Multi-tenant SaaS products",
      "Workflow and process automation",
      "Legacy modernisation and rescue",
      "Ongoing maintenance and feature work",
      "Clean handover and documentation",
    ],
    tech: ["Next.js", "Node.js", "Laravel", "Supabase", "Postgres", "Flutter", "AWS"],
    stages: defaultStages,
    relatedProducts: [
      { name: "Glamio", text: "A complete booking platform we built and run.", href: "/products/" },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const industries = [
  "Ecommerce & Retail",
  "Healthcare & Clinics",
  "Real Estate",
  "On-Demand & Delivery",
  "Education & eLearning",
  "SaaS & Startups",
  "Food & Restaurants",
  "Fitness & Studios",
  "Travel & Booking",
  "Media & Entertainment",
  "Finance & Fintech",
  "Logistics",
];