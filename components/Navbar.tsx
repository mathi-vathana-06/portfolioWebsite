"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";
import { PREMIUM_EASE } from "@/lib/animations";

export function Navbar() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/12 bg-[#0B1120]/75 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 rounded-xl px-1.5 py-1 transition"
          aria-label={`${SITE_CONFIG.name} — Home`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] shadow-[0_0_24px_rgba(79,70,229,0.45)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              MS
            </span>
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white sm:text-base">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8] sm:block">
              Frontend · UI/UX
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1.5 backdrop-blur-md lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute right-3 bottom-0 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] shadow-[0_0_12px_#06B6D4]"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-4 py-2 text-xs font-semibold tracking-wide text-white transition hover:border-[#06B6D4] hover:bg-[#06B6D4]/20 hover:shadow-[0_0_24px_rgba(6,182,212,0.28)] sm:inline-flex"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#06B6D4]" />
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] text-white transition hover:bg-white/[0.12] lg:hidden"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="h-0.5 w-5 rounded-full bg-white"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.18 }}
              className="h-0.5 w-5 rounded-full bg-white"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="h-0.5 w-5 rounded-full bg-white"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: PREMIUM_EASE }}
            className="overflow-hidden border-t border-white/12 bg-[#0B1120]/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? "border border-white/15 bg-white/[0.08] text-white"
                          : "text-[#94A3B8] hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
