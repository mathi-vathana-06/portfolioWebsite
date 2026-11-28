/* ==========================================================================
   Main Entry Point: Hydrate Sections, Animations, Modal & Icons
   ========================================================================== */

import {
  ABOUT_METRICS,
  EXPERIENCE_RESPONSIBILITIES,
  EXPERIENCE_TIMELINE,
  HERO_ROLES,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
} from "./data.js";
import { initNavbar } from "./navbar.js";
import { initContactForm } from "./form.js";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Hero Role Typing Animation */
function initRoleTyping() {
  const target = document.getElementById("hero-typing-text");
  if (!target) return;

  if (prefersReducedMotion()) {
    target.textContent = HERO_ROLES[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = HERO_ROLES[0].length;
  let isDeleting = false;
  let pauseTicks = 16;

  window.setInterval(() => {
    if (pauseTicks > 0) {
      pauseTicks -= 1;
      return;
    }

    const currentRole = HERO_ROLES[roleIdx];
    if (!isDeleting) {
      charIdx += 1;
      target.textContent = currentRole.slice(0, charIdx);
      if (charIdx >= currentRole.length) {
        isDeleting = true;
        pauseTicks = 18;
      }
    } else {
      charIdx -= 1;
      target.textContent = currentRole.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % HERO_ROLES.length;
        pauseTicks = 4;
      }
    }
  }, 65);
}

/* 2. Render Dynamic Sections from data.js */
function renderAboutMetrics() {
  const container = document.getElementById("about-stats-grid");
  if (!container) return;

  container.innerHTML = ABOUT_METRICS.map(
    (stat) => `
      <div class="glass-card glass-card--lift stat-card reveal">
        <div class="stat-value text-gradient" data-count-target="${stat.value}" data-count-suffix="${stat.suffix}">
          ${stat.value}${stat.suffix}
        </div>
        <div class="stat-label">${stat.label}</div>
        <p class="stat-detail">${stat.detail}</p>
      </div>
    `
  ).join("");
}

function renderSkills() {
  const container = document.getElementById("skills-grid");
  if (!container) return;

  container.innerHTML = SKILL_GROUPS.map(
    (group) => `
      <article class="glass-card glass-card--lift skill-group-card reveal">
        <div class="skill-group-head">
          <div class="icon-box" aria-hidden="true">
            <i data-lucide="${group.icon}"></i>
          </div>
          <div>
            <h3 style="font-size: 1.15rem; font-weight: 700;">${group.title}</h3>
            <p style="font-size: 0.8rem; color: var(--color-muted); margin-top: 0.2rem;">
              ${group.subtitle}
            </p>
          </div>
        </div>
        <div class="skill-items">
          ${group.skills
            .map(
              (skill) => `
                <div class="skill-row">
                  <div class="skill-row-top">
                    <span>${skill.name}</span>
                    <span class="skill-level-text">${skill.level}%</span>
                  </div>
                  <div class="progress-track" role="progressbar" aria-label="${skill.name}" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-fill" style="width: ${skill.level}%;"></div>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
    `
  ).join("");
}

function renderExperience() {
  const timelineContainer = document.getElementById("experience-timeline");
  const respContainer = document.getElementById("experience-responsibilities");

  if (timelineContainer) {
    timelineContainer.innerHTML = EXPERIENCE_TIMELINE.map(
      (item) => `
        <div class="timeline-item reveal">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="glass-card timeline-card">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem;">
              <span class="font-code" style="font-size: 0.75rem; color: var(--color-accent); text-transform: uppercase; letter-spacing: 0.14em;">
                ${item.phase}
              </span>
              <span class="badge-mono">${item.period}</span>
            </div>
            <h4 style="margin-top: 0.55rem; font-size: 1.25rem; font-weight: 700;">
              ${item.title}
            </h4>
            <p style="margin-top: 0.45rem; color: var(--color-muted); font-size: 0.94rem;">
              ${item.summary}
            </p>
          </div>
        </div>
      `
    ).join("");
  }

  if (respContainer) {
    respContainer.innerHTML = EXPERIENCE_RESPONSIBILITIES.map(
      (item) => `
        <li class="resp-item">
          <i data-lucide="check-circle-2" class="resp-icon" style="width: 1rem; height: 1rem;"></i>
          <span>${item}</span>
        </li>
      `
    ).join("");
  }
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(
    (project) => `
      <article class="glass-card glass-card--lift project-card reveal">
        <div class="project-preview">
          <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" />
          <span class="project-tag">${project.number} · ${project.category}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-badges">
            ${project.stack.map((tech) => `<span class="badge-mono">${tech}</span>`).join("")}
          </div>
          <div class="project-actions">
            <a
              href="${project.codeUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
              aria-label="View ${project.title} on ${project.codeLabel}"
            >
              <i data-lucide="${project.codeLabel === "Figma" ? "figma" : "github"}" style="width: 1rem; height: 1rem;"></i>
              ${project.codeLabel}
            </a>
            <button
              type="button"
              class="btn btn-primary"
              data-project-demo="${project.id}"
            >
              <i data-lucide="eye" style="width: 1rem; height: 1rem;"></i>
              Live Demo
            </button>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container) return;

  container.innerHTML = SERVICES.map(
    (service) => `
      <article class="glass-card glass-card--lift service-card reveal">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div class="icon-box" aria-hidden="true">
            <i data-lucide="${service.icon}"></i>
          </div>
          <a href="#contact" class="social-pill" aria-label="Inquire about ${service.title}">
            <i data-lucide="arrow-up-right" style="width: 0.9rem; height: 0.9rem;"></i>
          </a>
        </div>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-desc">${service.description}</p>
      </article>
    `
  ).join("");
}

/* 3. Interactive Project Live Demo Modal */
function initProjectModal() {
  const backdrop = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const imgEl = document.getElementById("modal-image");
  const summaryEl = document.getElementById("modal-summary");
  const metricsEl = document.getElementById("modal-metrics");
  const highlightsEl = document.getElementById("modal-highlights");
  const stackEl = document.getElementById("modal-stack");
  const codeLinkEl = document.getElementById("modal-code-link");

  if (!backdrop) return;

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    if (categoryEl) categoryEl.textContent = project.category;
    if (titleEl) titleEl.textContent = project.title;
    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.imageAlt;
    }
    if (summaryEl) summaryEl.textContent = project.summary;
    if (metricsEl) {
      metricsEl.innerHTML = project.metrics
        .map(
          (m) => `
            <div class="pillar-box" style="text-align: center;">
              <div style="font-size: 1.15rem; font-weight: 700;">${m.value}</div>
              <div style="font-size: 0.75rem; color: var(--color-muted);">${m.label}</div>
            </div>
          `
        )
        .join("");
    }
    if (highlightsEl) {
      highlightsEl.innerHTML = project.highlights
        .map(
          (h) => `
            <li class="resp-item">
              <i data-lucide="check-circle-2" class="resp-icon" style="width: 1rem; height: 1rem;"></i>
              <span>${h}</span>
            </li>
          `
        )
        .join("");
    }
    if (stackEl) {
      stackEl.innerHTML = project.stack
        .map((t) => `<span class="badge-mono">${t}</span>`)
        .join("");
    }
    if (codeLinkEl) {
      codeLinkEl.href = project.codeUrl;
      codeLinkEl.textContent = `View on ${project.codeLabel}`;
    }

    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    window.lucide?.createIcons();
    closeBtn?.focus();
  }

  function closeModal() {
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-demo]");
    if (trigger) {
      openModal(trigger.getAttribute("data-project-demo"));
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/* 4. Intersection Observer for Reveal & Metric Count-Up */
function initScrollRevealAndCounters() {
  const reveals = document.querySelectorAll(".reveal");

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        const counter = entry.target.querySelector("[data-count-target]");
        if (counter && !counter.dataset.counted) {
          counter.dataset.counted = "true";
          const targetVal = Number(counter.dataset.countTarget || 0);
          const suffix = counter.dataset.countSuffix || "";
          const start = performance.now();
          const duration = 900;

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = `${Math.round(eased * targetVal)}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* 5. Back To Top Button */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  btn?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  });
}

/* Initialize App */
document.addEventListener("DOMContentLoaded", () => {
  renderAboutMetrics();
  renderSkills();
  renderExperience();
  renderProjects();
  renderServices();

  initNavbar();
  initRoleTyping();
  initContactForm();
  initProjectModal();
  initScrollRevealAndCounters();
  initBackToTop();

  window.lucide?.createIcons();
});
