"use client";

import { ArrowUp, Dribbble, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS, type SocialLink } from "@/lib/constants";

const SOCIAL_ICONS: Record<SocialLink["iconName"], typeof Linkedin> = {
  Linkedin,
  Github,
  Dribbble,
  Mail,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/12 bg-[#0B1120]/90 pt-14 pb-10 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] font-mono text-sm font-bold text-white">
                MS
              </span>
              <span className="text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {SITE_CONFIG.role} crafting intuitive user interfaces, scalable
              design systems, and high-performance Next.js applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#94A3B8] transition-colors hover:text-[#06B6D4]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex flex-col items-start md:col-span-3 md:items-end">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.iconName];
                const isExternal = item.href.startsWith("http");

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-[#94A3B8] transition-all hover:-translate-y-0.5 hover:border-[#06B6D4]/50 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/15"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#06B6D4]" />
              Back To Top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row">
          <p>© {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono">
            Built with Next.js · TypeScript · Tailwind CSS · Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
