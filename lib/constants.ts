export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  level: number;
  tag: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "primary" | "secondary" | "accent";
  skills: SkillItem[];
}

export interface ExperienceMilestone {
  phase: string;
  title: string;
  period: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  stack: string[];
  summary: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  codeUrl: string;
  codeLabel: "GitHub" | "Figma";
  demoUrl: string;
  accentColor: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName:
    | "Code2"
    | "Figma"
    | "Layers"
    | "MonitorSmartphone"
    | "Sparkles"
    | "Gauge";
  accent: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
  iconName: "Linkedin" | "Github" | "Dribbble" | "Mail";
  description: string;
}

export const SITE_CONFIG = {
  name: "Mathivathana S",
  role: "Frontend Developer & UI/UX Designer",
  experience: "2+ Years",
  url: "https://mathivathana.dev",
  email: "mathivathana.design@gmail.com",
  location: "Remote · Available Worldwide",
  availability: "Open for Product Teams & Select Freelance",
  heroBio:
    "I design intuitive user interfaces and build responsive, high-performance web applications that turn complex ideas into seamless digital experiences.",
  typingTitles: [
    "Frontend Developer",
    "UI/UX Designer",
    "React & Next.js Specialist",
    "Creative Web Builder",
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "services", label: "Services", href: "#services" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_FLOATING_TECH = [
  { name: "React", icon: "/icons/react.svg", color: "#06B6D4", x: "-8%", y: "10%" },
  { name: "TypeScript", icon: "/icons/typescript.svg", color: "#4F46E5", x: "78%", y: "4%" },
  { name: "Figma", icon: "/icons/figma.svg", color: "#7C3AED", x: "86%", y: "38%" },
  { name: "Tailwind CSS", icon: "/icons/tailwind.svg", color: "#06B6D4", x: "-10%", y: "48%" },
  { name: "Next.js", icon: "/icons/nextjs.svg", color: "#FFFFFF", x: "82%", y: "74%" },
  { name: "HTML5 / CSS3", icon: "/icons/htmlcss.svg", color: "#F97316", x: "-4%", y: "80%" },
  { name: "GitHub", icon: "/icons/github.svg", color: "#94A3B8", x: "26%", y: "-6%" },
  { name: "VS Code", icon: "/icons/vscode.svg", color: "#38BDF8", x: "42%", y: "92%" },
] as const;

export const ABOUT_STATS: StatItem[] = [
  {
    value: 2,
    suffix: "+",
    label: "Years Experience",
    detail: "Shipping production web apps & design systems",
  },
  {
    value: 30,
    suffix: "+",
    label: "UI Screens Designed",
    detail: "High-fidelity user flows & responsive layouts",
  },
  {
    value: 25,
    suffix: "+",
    label: "Web Components Built",
    detail: "Accessible, tokenized, reusable UI primitives",
  },
  {
    value: 15,
    suffix: "+",
    label: "Projects Delivered",
    detail: "From SaaS dashboards to creative brand sites",
  },
];

export const ABOUT_SKILL_PILLS: string[] = [
  "React",
  "TypeScript",
  "Figma",
  "Tailwind CSS",
  "UI/UX Design",
  "Responsive Design",
  "Design Systems",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-core",
    title: "Frontend Core",
    subtitle: "Semantic markup, modern CSS architecture & strongly-typed JS",
    accent: "primary",
    skills: [
      { name: "HTML5", level: 96, tag: "Semantic & ARIA" },
      { name: "CSS3", level: 95, tag: "Grid, Flex & Motion" },
      { name: "JavaScript (ES6+)", level: 93, tag: "Async & Modular" },
      { name: "TypeScript", level: 91, tag: "Type-Safe UI" },
    ],
  },
  {
    id: "frameworks-styling",
    title: "Frameworks & Styling",
    subtitle: "Production React ecosystems, utility systems & physics motion",
    accent: "accent",
    skills: [
      { name: "React", level: 95, tag: "Hooks & Patterns" },
      { name: "Next.js", level: 92, tag: "App Router & SSR" },
      { name: "Tailwind CSS", level: 96, tag: "Design Tokens" },
      { name: "Framer Motion", level: 90, tag: "Spring Micro-UX" },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Human-centered flows, systems thinking & visual hierarchy",
    accent: "secondary",
    skills: [
      { name: "Wireframing", level: 94, tag: "IA & User Flows" },
      { name: "Prototyping", level: 92, tag: "Interactive Flows" },
      { name: "User Research", level: 88, tag: "Usability Audits" },
      { name: "Design Systems", level: 93, tag: "Tokens & Specs" },
      { name: "Typography & Color Theory", level: 94, tag: "Contrast & Scale" },
    ],
  },
  {
    id: "design-dev-tools",
    title: "Design & Dev Tools",
    subtitle: "Seamless handoff from Figma frames to optimized code",
    accent: "primary",
    skills: [
      { name: "Figma", level: 96, tag: "Auto Layout & Variants" },
      { name: "Adobe XD", level: 86, tag: "UI Prototyping" },
      { name: "Git & GitHub", level: 91, tag: "Branching & PRs" },
      { name: "VS Code", level: 95, tag: "DX & Tooling" },
      { name: "Chrome DevTools", level: 92, tag: "Profiling & Audits" },
    ],
  },
  {
    id: "web-standards",
    title: "Web Standards & Optimization",
    subtitle: "Accessible, resilient & 95+ Lighthouse experiences everywhere",
    accent: "accent",
    skills: [
      { name: "Responsive Design", level: 97, tag: "320px to 4K" },
      { name: "Accessibility (WCAG)", level: 92, tag: "WCAG AA & Keyboard" },
      { name: "Cross-Browser Compatibility", level: 93, tag: "Consistent UI" },
      { name: "Web Performance (Core Web Vitals)", level: 94, tag: "LCP, CLS & INP" },
    ],
  },
];

export const EXPERIENCE_DATA = {
  position: "Frontend Developer & UI/UX Designer",
  experience: "2+ Years",
  summary:
    "Bridging product design and frontend engineering—owning the full lifecycle from discovery wireframes and tokenized Figma libraries to accessible, high-converting React and Next.js interfaces.",
  responsibilities: [
    "Designed responsive wireframes, user flows, and interactive prototypes in Figma",
    "Translated high-fidelity UI/UX mockups into pixel-perfect React & Next.js applications",
    "Built reusable UI component libraries and scalable design systems",
    "Implemented smooth micro-interactions and page transitions using Framer Motion",
    "Conducted usability reviews and improved user engagement metrics",
    "Optimized frontend bundle sizes, image loading, and Core Web Vitals",
    "Ensured WCAG AA accessibility compliance and keyboard navigation",
    "Collaborated closely with backend engineers and product stakeholders in Agile sprints",
    "Maintained cross-browser and multi-device responsiveness across mobile, tablet, and desktop",
  ],
  timelinePhases: [
    {
      phase: "01 · Design & Prototyping",
      title: "Product Discovery, UX Flows & Figma Systems",
      period: "Design Craft",
      organization: "User-Centered Architecture",
      summary:
        "Shaping ambiguous product requirements into intuitive user journeys, interactive Figma prototypes, and tokenized visual systems.",
      highlights: [
        "Designed responsive wireframes, user flows, and interactive prototypes in Figma",
        "Built reusable UI component libraries and scalable design systems",
        "Conducted usability reviews and improved user engagement metrics",
      ],
    },
    {
      phase: "02 · Frontend Engineering",
      title: "React, Next.js & Motion Implementation",
      period: "Production Code",
      organization: "Modular TypeScript UI",
      summary:
        "Translating high-fidelity Figma specifications into resilient, type-safe React and Next.js applications enriched with purposeful motion.",
      highlights: [
        "Translated high-fidelity UI/UX mockups into pixel-perfect React & Next.js applications",
        "Implemented smooth micro-interactions and page transitions using Framer Motion",
        "Collaborated closely with backend engineers and product stakeholders in Agile sprints",
      ],
    },
    {
      phase: "03 · Quality & Performance",
      title: "Core Web Vitals, WCAG AA & Multi-Device Polish",
      period: "Optimization",
      organization: "95+ Lighthouse Standards",
      summary:
        "Hardening interfaces for real-world speed, keyboard accessibility, and consistent rendering across every viewport and browser.",
      highlights: [
        "Optimized frontend bundle sizes, image loading, and Core Web Vitals",
        "Ensured WCAG AA accessibility compliance and keyboard navigation",
        "Maintained cross-browser and multi-device responsiveness across mobile, tablet, and desktop",
      ],
    },
  ] satisfies ExperienceMilestone[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard UI & Frontend",
    category: "Web Application · Data Visualization",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    summary:
      "Interactive data visualization dashboard with dark mode, reusable widgets, and responsive grid layouts.",
    image: "/images/project-saas.svg",
    imageAlt: "SaaS Analytics Dashboard interface illustration showing dark mode revenue charts and KPI widgets",
    metrics: [
      { label: "Reusable Widgets", value: "18+" },
      { label: "Lighthouse Score", value: "99/100" },
      { label: "Load Time", value: "0.8s" },
    ],
    highlights: [
      "Modular chart and KPI card architecture with strict TypeScript contracts",
      "Adaptive 12-column bento grid scaling smoothly from 320px mobile to 1920px desktop",
      "Keyboard-accessible filter drawers, command palette, and live metric comparisons",
    ],
    codeUrl: "https://github.com/mathivathana-s",
    codeLabel: "GitHub",
    demoUrl: "#project-preview-saas-analytics-dashboard",
    accentColor: "#4F46E5",
  },
  {
    id: "ecommerce-design-system",
    title: "E-Commerce Experience & Design System",
    category: "Storefront · Design System",
    stack: ["Next.js", "Figma", "Framer Motion"],
    summary:
      "End-to-end storefront redesign featuring intuitive product filtering, micro-interactions, and a tokenized component library.",
    image: "/images/project-ecommerce.svg",
    imageAlt: "E-Commerce Experience and Design System illustration showing product cards and token palette",
    metrics: [
      { label: "Design Tokens", value: "120+" },
      { label: "Checkout Flow", value: "-34% Friction" },
      { label: "Core Web Vitals", value: "Passed" },
    ],
    highlights: [
      "Unified Figma-to-code token pipeline covering color, spacing, elevation, and motion",
      "Instant multi-facet product filtering with layout-preserving spring transitions",
      "Slide-over cart drawer and responsive PDP gallery engineered with next/image",
    ],
    codeUrl: "https://github.com/mathivathana-s",
    codeLabel: "GitHub",
    demoUrl: "#project-preview-ecommerce-design-system",
    accentColor: "#06B6D4",
  },
  {
    id: "fintech-case-study",
    title: "FinTech Mobile & Web App Case Study",
    category: "UX Research · Product Design",
    stack: ["Figma", "UI/UX Research", "Prototyping"],
    summary:
      "Complete UX case study covering user personas, wireframes, usability testing, and high-fidelity interactive prototypes.",
    image: "/images/project-fintech.svg",
    imageAlt: "FinTech Mobile and Web App UX Case Study illustration with wireframes and mobile wallet screens",
    metrics: [
      { label: "UI Screens", value: "30+" },
      { label: "Task Success", value: "94%" },
      { label: "User Flows", value: "6 End-to-End" },
    ],
    highlights: [
      "Synthesized user interviews into clear personas, empathy maps, and information architecture",
      "Iterated from low-fidelity wireframes to interactive high-contrast dark & light prototypes",
      "Validated transfer and portfolio onboarding flows through moderated usability testing",
    ],
    codeUrl: "https://www.behance.net/",
    codeLabel: "Figma",
    demoUrl: "#project-preview-fintech-case-study",
    accentColor: "#7C3AED",
  },
  {
    id: "creative-agency-landing",
    title: "Modern Creative Agency Landing Page",
    category: "Creative Web · Motion Engineering",
    stack: ["Next.js", "GSAP", "Three.js"],
    summary:
      "High-converting, motion-rich web experience engineered for 98+ Lighthouse performance and fluid scroll storytelling.",
    image: "/images/project-agency.svg",
    imageAlt: "Modern Creative Agency Landing Page illustration showing 3D WebGL geometry and editorial typography",
    metrics: [
      { label: "Lighthouse", value: "98+" },
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Accessibility", value: "WCAG AA" },
    ],
    highlights: [
      "GPU-composited GSAP ScrollTrigger timelines paired with lightweight Three.js ambient shaders",
      "Respects prefers-reduced-motion with graceful static fallbacks for every animated scene",
      "Editorial typographic hierarchy with sub-second FCP and zero cumulative layout shift",
    ],
    codeUrl: "https://github.com/mathivathana-s",
    codeLabel: "GitHub",
    demoUrl: "#project-preview-creative-agency-landing",
    accentColor: "#4F46E5",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "frontend-web-development",
    title: "Frontend Web Development",
    description:
      "Production-grade React, Next.js, and TypeScript applications architected for maintainability, speed, and pixel accuracy.",
    deliverables: ["Next.js App Router", "Modular TypeScript", "Clean API Integration"],
    iconName: "Code2",
    accent: "#4F46E5",
  },
  {
    id: "ui-ux-design-prototyping",
    title: "UI/UX Design & Prototyping",
    description:
      "User-centered interfaces, clear information architecture, and interactive Figma prototypes ready for stakeholder testing.",
    deliverables: ["User Flows & Wireframes", "High-Fidelity UI", "Interactive Prototypes"],
    iconName: "Figma",
    accent: "#7C3AED",
  },
  {
    id: "design-system-architecture",
    title: "Design System Architecture",
    description:
      "Scalable component libraries and design tokens connecting Figma variables directly to reusable Tailwind & React primitives.",
    deliverables: ["Tokenized Foundations", "Accessible Components", "Documentation"],
    iconName: "Layers",
    accent: "#06B6D4",
  },
  {
    id: "responsive-website-redesign",
    title: "Responsive Website Redesign",
    description:
      "Transforming dated interfaces into modern, conversion-focused experiences across 320px mobile to 1920px+ displays.",
    deliverables: ["Visual Modernization", "Mobile-First Grids", "Cross-Browser QA"],
    iconName: "MonitorSmartphone",
    accent: "#4F46E5",
  },
  {
    id: "interactive-landing-pages",
    title: "Interactive Landing Pages",
    description:
      "Memorable product launches featuring Framer Motion micro-interactions, GSAP scroll storytelling, and subtle Three.js depth.",
    deliverables: ["Scroll Choreography", "Micro-Interactions", "Hero Visual Craft"],
    iconName: "Sparkles",
    accent: "#7C3AED",
  },
  {
    id: "performance-accessibility-audits",
    title: "Web Performance & Accessibility Audits",
    description:
      "Deep Core Web Vitals optimization, bundle trimming, semantic HTML refactoring, and WCAG AA keyboard navigation compliance.",
    deliverables: ["95+ Lighthouse Targets", "WCAG AA Compliance", "Bundle Optimization"],
    iconName: "Gauge",
    accent: "#06B6D4",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    handle: "in/mathivathana-s",
    href: "https://www.linkedin.com/",
    iconName: "Linkedin",
    description: "Connect for full-time roles & product collaborations",
  },
  {
    name: "GitHub",
    handle: "@mathivathana-s",
    href: "https://github.com/",
    iconName: "Github",
    description: "Explore clean React, Next.js & TypeScript architecture",
  },
  {
    name: "Behance / Dribbble",
    handle: "@mathivathana.ui",
    href: "https://www.behance.net/",
    iconName: "Dribbble",
    description: "Browse UI/UX case studies, wireframes & design systems",
  },
  {
    name: "Email",
    handle: "mathivathana.design@gmail.com",
    href: "mailto:mathivathana.design@gmail.com",
    iconName: "Mail",
    description: "Direct inbox for project inquiries & interviews",
  },
];
