# Mathivathana S — Frontend Developer & UI/UX Designer Portfolio

A lightweight, framework-free personal portfolio website crafted with semantic **HTML5**, modular **CSS3**, **Vanilla JavaScript (ES6+)**, and **Lucide Icons**.

## Features

- Dark glassmorphism design system (`#0B1120`, `#4F46E5`, `#7C3AED`, `#06B6D4`) with aurora mesh backdrop
- Sticky glass navbar with scroll-spy active section underline and accessible mobile hamburger menu
- Hero section with role typing animation, exact bio, resume download, social links, and UI/UX Design-to-Code workspace card
- Two-column About section with animated count-up metrics and specialization pills
- Grouped Skills cards with animated proficiency bars across Frontend, UI/UX Design, Tools, and Core Web Practices
- Timeline Experience section highlighting 2+ years of Frontend & UI/UX work
- Four interactive Project cards with custom SVG previews, GitHub/Figma links, and Live Demo preview modal
- Six Service cards, validated Contact form with instant feedback, and smooth Back-to-Top Footer
- Responsive across `320px`, `480px`, `768px`, `1024px`, `1440px`, and `1920px`

## Directory Structure

```text
mathivathana-portfolio/
├── index.html                  # Main semantic HTML5 entry point
├── robots.txt                  # Search engine crawler directives
├── sitemap.xml                 # XML sitemap for SEO
├── README.md                   # Project setup & structure documentation
│
├── src/
│   ├── styles/
│   │   ├── variables.css       # CSS custom properties (colors, spacing, typography)
│   │   ├── main.css            # Core layout, glassmorphism, aurora backgrounds & utilities
│   │   ├── components.css      # Navbar, cards, buttons, timeline & form styles
│   │   └── responsive.css      # Media queries (320px to 1920px breakpoints)
│   │
│   └── js/
│       ├── main.js             # Entry script initializing all modules
│       ├── navbar.js           # Sticky blur header, active link spy & mobile menu toggle
│       ├── data.js             # Structured data for projects, skills & experience
│       └── form.js             # Contact form validation & interactive submission state
│
└── assets/
    ├── images/                 # Profile visuals & project previews
    ├── icons/                  # Custom SVG icons & favicon
    └── resume/
        ├── Mathivathana_S_Resume.pdf
        └── resume.pdf          # Downloadable resume file
```

## Local Preview & Hosting

Open `index.html` directly with any static server or deploy directly to **Vercel** / **GitHub Pages** (Framework Preset: `Other`, Root Directory: `./`).
