/* ==========================================================================
   Navbar Module: Sticky Blur, Active Scroll Spy & Mobile Drawer
   ========================================================================== */

export function initNavbar() {
  const header = document.getElementById("site-header");
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const desktopLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
  const allNavLinks = [...desktopLinks, ...mobileLinks];
  const scrollProgress = document.getElementById("scroll-progress");

  const sectionIds = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "services",
    "contact",
  ];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveLink(activeId) {
    allNavLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      const isActive = targetId === activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function closeMobileDrawer() {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Open navigation menu");
    mobileDrawer.classList.remove("is-open");
  }

  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${ratio.toFixed(1)}%`;
    }

    const triggerLine = scrollY + window.innerHeight * 0.34;
    let currentId = sectionIds[0];

    for (let i = sections.length - 1; i >= 0; i -= 1) {
      if (sections[i].offsetTop <= triggerLine) {
        currentId = sections[i].id;
        break;
      }
    }

    setActiveLink(currentId);
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const expanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      hamburgerBtn.setAttribute("aria-expanded", String(!expanded));
      hamburgerBtn.setAttribute(
        "aria-label",
        expanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileDrawer.classList.toggle("is-open", !expanded);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileDrawer();
    }
  });

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}
