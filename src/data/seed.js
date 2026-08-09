export const site = {
  name: "Datum",
  tagline: "We Build Technology That Moves Businesses Forward.",
  description:
    "Datum designs and develops modern software, digital platforms, and intelligent technology solutions that help businesses operate, grow, and innovate.",
  url: "https://datum.dev",
  email: "hello@datum.dev",
  phone: "+250 780 000 000",
  location: "Kigali, Rwanda",
  responseTime: "We reply within one business day.",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Projects", href: "/projects" },
    { label: "Products", href: "/products" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    company: {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Projects", href: "/projects" },
        { label: "Products", href: "/products" },
        { label: "Insights", href: "/insights" },
        { label: "Contact", href: "/contact" },
      ],
    },
    services: {
      title: "Services",
      links: [
        { label: "Software Development", href: "/services/software-development" },
        { label: "Web Development", href: "/services/web-development" },
        { label: "Mobile Development", href: "/services/mobile-development" },
        { label: "AI & Automation", href: "/services/ai-automation" },
        { label: "Cloud & DevOps", href: "/services/cloud-devops" },
        { label: "Cybersecurity", href: "/services/cybersecurity" },
      ],
    },
    solutions: {
      title: "Solutions",
      links: [
        { label: "Business Management Systems", href: "/solutions/business-management-systems" },
        { label: "Payment Solutions", href: "/solutions/payment-solutions" },
        { label: "Custom Platforms", href: "/solutions/custom-platforms" },
        { label: "SaaS Solutions", href: "/solutions/saas-solutions" },
      ],
    },
  },
};

export const services = [
  {
    slug: "software-development",
    title: "Software Development",
    line: "Custom software engineered for your business operations, not off-the-shelf.",
    description:
      "We design and build bespoke software systems around how your business actually works — from internal tools to full product platforms. Every build starts with architecture, not assumptions.",
    capabilities: ["Web applications", "SaaS platforms", "APIs & integrations"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    line: "Fast, modern, scalable web experiences.",
    description:
      "High-performance websites and web platforms built with modern frameworks. Engineered for speed, SEO, and a user experience that converts.",
    capabilities: ["Next.js / React frontends", "High-performance builds", "CMS & e-commerce"],
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    line: "Native-feel apps on both platforms from one codebase.",
    description:
      "Cross-platform mobile applications that feel native on iOS and Android — built once, shipped everywhere, with offline and push capabilities where you need them.",
    capabilities: ["React Native", "Flutter", "App store publishing"],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    line: "Put intelligence in your workflows and decisions.",
    description:
      "We integrate large language models, machine learning, and automation into your operations — turning repetitive work into systems that decide, respond, and scale.",
    capabilities: ["LLM integrations", "Workflow automation", "Data & ML pipelines"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    line: "Reliable, scalable infrastructure with deployment pipelines.",
    description:
      "Cloud architecture, containerization, and CI/CD that ship features safely and scale under load. We make deployment boring and dependable.",
    capabilities: ["AWS infrastructure", "Docker", "CI/CD & observability"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    line: "Security-first development and hardening.",
    description:
      "Security engineered into every layer — secure architecture, threat review, and compliance-ready builds. We protect your data and your customers.",
    capabilities: ["Secure architecture", "Security audits", "Compliance-ready builds"],
  },
];

export const solutions = [
  {
    slug: "business-management-systems",
    title: "Business Management Systems",
    line: "End-to-end systems that run operations — clients, staff, finance, and reporting in one place.",
    description:
      "A complete operations backbone for services companies: manage clients, projects, staff, billing, and reporting from a single dashboard built for your workflow.",
    features: ["Client & project management", "Finance & invoicing", "Team operations", "Reporting dashboards"],
  },
  {
    slug: "payment-solutions",
    title: "Payment Solutions",
    line: "Integrated payment platforms — mobile money, cards, and reconciliation.",
    description:
      "Unified payment gateways that accept mobile money and cards, reconcile transactions automatically, and give you clean financial reporting.",
    features: ["Mobile money & card payments", "Automatic reconciliation", "Secure transaction handling", "Financial reporting"],
  },
  {
    slug: "custom-platforms",
    title: "Custom Platforms",
    line: "Bespoke platforms tailored to how your industry actually works.",
    description:
      "When off-the-shelf software doesn't fit, we design and build a platform around your industry's real workflows — and grow it with you.",
    features: ["Tailored to your workflow", "Modular & extensible", "Industry-specific features", "Long-term evolution"],
  },
  {
    slug: "saas-solutions",
    title: "SaaS Solutions",
    line: "Multi-tenant software as a service, built to scale.",
    description:
      "From idea to subscription product: multi-tenant architecture, billing, onboarding, and analytics — the full machinery of a modern SaaS.",
    features: ["Multi-tenant architecture", "Subscription billing", "Self-serve onboarding", "Usage analytics"],
  },
];

export const projects = [
  {
    title: "Guardsmark Security Platform",
    tag: "Web · SaaS",
    oneLiner: "Security operations platform — the Datum flagship build.",
    description:
      "A security operations platform that coordinates guards, sites, and incident reporting in real time, with scheduling, live status, and analytics for operations teams.",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    status: "shipped",
  },
  {
    title: "RouteWise",
    tag: "Mobile · Cloud",
    oneLiner: "Route optimization and delivery tracking for fleet operations.",
    description:
      "A mobile-first platform that optimizes delivery routes, tracks drivers live, and gives dispatchers a clear view of every fleet in motion.",
    stack: ["React Native", "Node.js", "Redis", "AWS"],
    status: "shipped",
  },
  {
    title: "Payment Integration Platform",
    tag: "Fintech · APIs",
    oneLiner: "Unified payment gateway with mobile money and card reconciliation.",
    description:
      "A single integration layer for mobile money and card payments with automatic reconciliation and a clean reporting dashboard for finance teams.",
    stack: ["Node.js", "TypeScript", "PostgreSQL"],
    status: "in-progress",
  },
  {
    title: "Business Management System",
    tag: "SaaS · Software",
    oneLiner: "Full business operations suite for services companies.",
    description:
      "An end-to-end suite managing clients, projects, invoicing, and team operations for growing services companies.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    status: "upcoming",
  },
];

export const products = [
  {
    name: "DatumSuite",
    tagline: "Business management, in one place.",
    description:
      "A SaaS suite for services companies — clients, projects, invoicing, and reporting without spreadsheet chaos.",
    status: "coming-soon",
  },
  {
    name: "DatumPay",
    tagline: "Payments that just work.",
    description:
      "A unified payment platform for African businesses — mobile money, cards, and reconciliation in one API.",
    status: "coming-soon",
  },
  {
    name: "GuardLink",
    tagline: "Security operations, connected.",
    description:
      "The product version of our security operations platform — incident response and site monitoring for modern security teams.",
    status: "beta",
  },
];

export const technology = [
  { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Python", "REST APIs", "GraphQL"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  { category: "Cloud", items: ["AWS", "Docker", "Vercel", "CI/CD"] },
  { category: "Mobile", items: ["React Native", "Flutter"] },
  { category: "AI", items: ["OpenAI", "Machine Learning", "LLM Integrations"] },
];

export const whyDatum = [
  {
    title: "Modern technology",
    description:
      "We build with today's stack, not yesterday's templates — so your product stays current and maintainable.",
  },
  {
    title: "Scalable architecture",
    description:
      "Systems are designed to grow with your business, from first users to production scale.",
  },
  {
    title: "Security-first development",
    description:
      "Security is engineered in from the start — not bolted on at the end.",
  },
  {
    title: "User-centered design",
    description:
      "Interfaces your team will actually want to use, not just screens that look good in a deck.",
  },
  {
    title: "Reliable support",
    description:
      "We ship it, then we stand behind it — with monitoring, maintenance, and a team that responds.",
  },
];

export const insights = [];
