/* ==========================================================================
   Portfolio Structured Data Module
   ========================================================================== */

export const SITE_INFO = {
  name: "Mathivathana S",
  role: "Frontend Developer & UI/UX Designer",
  experience: "2+ Years",
  githubUrl: "https://github.com/mathi-vathana-06",
  linkedinUrl: "https://www.linkedin.com/in/mathi-vathana-s/",
  behanceUrl: "https://www.behance.net/",
  email: "mathivathana.design@gmail.com",
  resumePath: "assets/resume/Mathivathana_S_Resume.pdf",
  heroBio:
    "I design intuitive user interfaces and build responsive, clean web experiences that turn complex ideas into seamless digital products.",
};

export const HERO_ROLES = [
  "Frontend Developer",
  "UI/UX Designer",
  "Creative Web Designer",
];

export const ABOUT_METRICS = [
  {
    value: 2,
    suffix: "+",
    label: "Years Experience",
    detail: "Crafting clean web UIs and user-centered design flows",
  },
  {
    value: 30,
    suffix: "+",
    label: "UI Screens Designed",
    detail: "Responsive wireframes, web apps & interactive prototypes",
  },
  {
    value: 25,
    suffix: "+",
    label: "Reusable Components Built",
    detail: "Accessible cards, navbars, forms & tokenized UI kits",
  },
  {
    value: 15,
    suffix: "+",
    label: "Projects Delivered",
    detail: "From SaaS dashboards to responsive brand landing pages",
  },
];

export const SKILL_GROUPS = [
  {
    id: "frontend-fundamentals",
    title: "Frontend Fundamentals",
    subtitle: "Semantic markup, responsive layouts & clean ES6+ logic",
    icon: "code-2",
    skills: [
      { name: "HTML5", level: 96 },
      { name: "CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Human-centered flows, systems thinking & visual hierarchy",
    icon: "figma",
    skills: [
      { name: "Wireframing", level: 94 },
      { name: "Prototyping", level: 93 },
      { name: "User Flows", level: 91 },
      { name: "Design Systems", level: 93 },
      { name: "Typography & Color Theory", level: 94 },
    ],
  },
  {
    id: "design-collaboration-tools",
    title: "Design & Collaboration Tools",
    subtitle: "Seamless handoff from design canvas to versioned code",
    icon: "wrench",
    skills: [
      { name: "Figma", level: 96 },
      { name: "Adobe XD", level: 88 },
      { name: "Git & GitHub", level: 91 },
      { name: "VS Code", level: 95 },
      { name: "Chrome DevTools", level: 92 },
    ],
  },
  {
    id: "core-web-practices",
    title: "Core Web Practices",
    subtitle: "Accessible, fast, and consistent experiences across devices",
    icon: "shield-check",
    skills: [
      { name: "Responsive Web Design", level: 97 },
      { name: "Accessibility (WCAG Basics)", level: 92 },
      { name: "Cross-Browser Compatibility", level: 93 },
      { name: "Semantic HTML", level: 96 },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    phase: "Phase 01 · Design & Prototyping",
    period: "UI/UX Craft",
    title: "Wireframing, User Flows & Figma Prototypes",
    summary:
      "Shaping product requirements into intuitive navigation, clear visual hierarchy, and interactive prototypes validated through usability reviews.",
  },
  {
    phase: "Phase 02 · Frontend Engineering",
    period: "Clean Code",
    title: "Responsive HTML5, CSS3 & ES6+ Implementation",
    summary:
      "Translating high-fidelity Figma frames into reusable UI components, consistent style guides, and smooth cross-browser web pages.",
  },
  {
    phase: "Phase 03 · Accessibility & Polish",
    period: "WCAG AA Standards",
    title: "Collaboration, Keyboard Navigation & Multi-Device QA",
    summary:
      "Partnering with developers and stakeholders to deliver WCAG AA accessible layouts across mobile, tablet, and desktop screens.",
  },
];

export const EXPERIENCE_RESPONSIBILITIES = [
  "Designed responsive wireframes, user flows, and interactive prototypes in Figma",
  "Translated UI/UX mockups into clean, responsive HTML, CSS, and JavaScript web pages",
  "Built reusable UI components and consistent style guides",
  "Conducted usability reviews to improve navigation clarity and user experience",
  "Ensured accessibility standards (WCAG AA) and keyboard-friendly layouts",
  "Collaborated with developers and stakeholders to deliver user-friendly interfaces",
  "Maintained cross-browser and multi-device responsiveness across mobile, tablet, and desktop",
];

export const PROJECTS = [
  {
    id: "saas-analytics",
    number: "01",
    category: "Web App · Data UI",
    title: "SaaS Analytics Dashboard UI & Frontend",
    stack: ["HTML5", "Tailwind CSS", "JavaScript"],
    summary:
      "Clean data visualization dashboard interface with dark mode, reusable cards, and responsive grid layouts.",
    image: "assets/images/project-saas.svg",
    imageAlt:
      "SaaS Analytics Dashboard UI showing dark mode charts and KPI widgets",
    codeLabel: "GitHub",
    codeUrl: "https://github.com/mathi-vathana-06",
    highlights: [
      "Modular KPI widget grid adapting cleanly from 320px mobile to 1920px desktop",
      "Dark-first visual hierarchy with crisp contrast and keyboard-friendly controls",
      "Interactive metric filters and clean tabular alignment for fast executive scanning",
    ],
    metrics: [
      { label: "Reusable Widgets", value: "18+" },
      { label: "Breakpoints", value: "6 Viewports" },
      { label: "Contrast", value: "WCAG AA" },
    ],
  },
  {
    id: "ecommerce-storefront",
    number: "02",
    category: "Storefront · Design System",
    title: "E-Commerce Storefront & Design System",
    stack: ["Figma", "Tailwind CSS", "Responsive UI"],
    summary:
      "End-to-end storefront redesign featuring intuitive product filtering, clean typography, and a tokenized UI kit.",
    image: "assets/images/project-ecommerce.svg",
    imageAlt:
      "E-Commerce Storefront and Design System showing product cards and color tokens",
    codeLabel: "Figma",
    codeUrl: "https://github.com/mathi-vathana-06",
    highlights: [
      "Tokenized color, spacing, and typography system linking Figma directly to CSS",
      "Streamlined category filter pills and responsive product grid cards",
      "Friction-free checkout summary layout built with mobile-first clarity",
    ],
    metrics: [
      { label: "UI Tokens", value: "120+" },
      { label: "Component Variants", value: "40+" },
      { label: "Mobile UX", value: "100% Fluid" },
    ],
  },
  {
    id: "fintech-case-study",
    number: "03",
    category: "UX Case Study · Prototyping",
    title: "FinTech Mobile & Web App Case Study",
    stack: ["Figma", "UI/UX Research", "Prototyping"],
    summary:
      "Complete UX case study covering user personas, wireframes, usability testing, and interactive prototypes.",
    image: "assets/images/project-fintech.svg",
    imageAlt:
      "FinTech Mobile and Web App UX Case Study showing personas, wireframes, and mobile screens",
    codeLabel: "Figma",
    codeUrl: "https://github.com/mathi-vathana-06",
    highlights: [
      "Synthesized user research into clear personas, journey maps, and core user flows",
      "Iterated from low-fidelity wireframes to high-fidelity clickable Figma prototypes",
      "Validated quick-transfer and transaction clarity through usability review rounds",
    ],
    metrics: [
      { label: "UI Screens", value: "30+" },
      { label: "User Flows", value: "6 End-to-End" },
      { label: "Task Clarity", value: "94% Pass" },
    ],
  },
  {
    id: "creative-agency-landing",
    number: "04",
    category: "Landing Page · Web Craft",
    title: "Modern Creative Agency Landing Page",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary:
      "High-converting, cleanly structured landing page built with modern visual hierarchy and responsive layouts.",
    image: "assets/images/project-agency.svg",
    imageAlt:
      "Modern Creative Agency Landing Page illustration with editorial typography and glass cards",
    codeLabel: "GitHub",
    codeUrl: "https://github.com/mathi-vathana-06",
    highlights: [
      "Editorial typographic rhythm paired with glassmorphism surface depth",
      "Semantic HTML5 structure with smooth CSS transitions and clean ES6+ interactions",
      "Zero layout shift and responsive grid precision across desktop and mobile",
    ],
    metrics: [
      { label: "Markup", value: "Semantic" },
      { label: "Motion", value: "60 FPS CSS" },
      { label: "Accessibility", value: "Keyboard Ready" },
    ],
  },
];

export const SERVICES = [
  {
    title: "Frontend Web Development",
    icon: "code-2",
    description:
      "Clean, semantic HTML5, CSS3, Tailwind CSS, and modular ES6+ JavaScript built for speed and maintainability.",
  },
  {
    title: "UI/UX Design & Prototyping",
    icon: "figma",
    description:
      "Intuitive user flows, clear wireframes, and interactive Figma prototypes tailored to user needs and product goals.",
  },
  {
    title: "Design System & Style Guides",
    icon: "layers",
    description:
      "Consistent typography scales, color tokens, and reusable component libraries that keep design and code in sync.",
  },
  {
    title: "Responsive Website Redesign",
    icon: "monitor-smartphone",
    description:
      "Modernizing existing websites into polished, mobile-first experiences from 320px phones to 1920px monitors.",
  },
  {
    title: "Landing Page Design & Build",
    icon: "sparkles",
    description:
      "High-clarity product and portfolio landing pages with purposeful visual hierarchy and conversion-focused CTAs.",
  },
  {
    title: "UI & Accessibility Audits",
    icon: "check-circle-2",
    description:
      "Usability reviews, WCAG AA contrast checks, keyboard navigation fixes, and cross-browser layout QA.",
  },
];
