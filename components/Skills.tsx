"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Figma,
  Gauge,
  Layers,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/lib/constants";
import {
  fadeInUp,
  PREMIUM_EASE,
  staggerContainer,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeader } from "./ui/SectionHeader";

const GROUP_ICONS: Record<string, typeof Code2> = {
  "frontend-core": Code2,
  "frameworks-styling": Layers,
  "ui-ux-design": Figma,
  "design-dev-tools": Wrench,
  "web-standards": Gauge,
};

const ACCENT_MAP: Record<
  SkillGroup["accent"],
  {
    bar: string;
    badge: string;
    iconBg: string;
    hoverBorder: string;
  }
> = {
  primary: {
    bar: "from-[#4F46E5] to-[#7C3AED]",
    badge: "text-[#A5B4FC] border-[#4F46E5]/35 bg-[#4F46E5]/15",
    iconBg: "from-[#4F46E5]/30 to-[#7C3AED]/20 text-[#A5B4FC]",
    hoverBorder: "hover:border-[#4F46E5]/55 hover:shadow-[0_24px_60px_rgba(79,70,229,0.24)]",
  },
  secondary: {
    bar: "from-[#7C3AED] to-[#06B6D4]",
    badge: "text-[#DDD6FE] border-[#7C3AED]/35 bg-[#7C3AED]/15",
    iconBg: "from-[#7C3AED]/30 to-[#06B6D4]/20 text-[#DDD6FE]",
    hoverBorder: "hover:border-[#7C3AED]/55 hover:shadow-[0_24px_60px_rgba(124,58,237,0.24)]",
  },
  accent: {
    bar: "from-[#06B6D4] to-[#4F46E5]",
    badge: "text-[#67E8F9] border-[#06B6D4]/35 bg-[#06B6D4]/15",
    iconBg: "from-[#06B6D4]/30 to-[#4F46E5]/20 text-[#67E8F9]",
    hoverBorder: "hover:border-[#06B6D4]/55 hover:shadow-[0_24px_60px_rgba(6,182,212,0.24)]",
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="skills-heading">
          <SectionHeader
            eyebrow="Capabilities"
            title="Full-Spectrum Craft Across"
            highlight="UI/UX & Frontend"
            description="Grouped capabilities honed over 2+ years of designing systems in Figma and shipping resilient React & Next.js interfaces."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {SKILL_GROUPS.map((group, groupIndex) => {
            const Icon = GROUP_ICONS[group.id] ?? Cpu;
            const styles = ACCENT_MAP[group.accent];
            const isLastWide = groupIndex === SKILL_GROUPS.length - 1;

            return (
              <motion.div
                key={group.id}
                variants={fadeInUp}
                className={isLastWide ? "md:col-span-2 xl:col-span-2" : ""}
              >
                <GlassCard
                  hoverGlow={false}
                  className={`group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${styles.hoverBorder}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br ${styles.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {group.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-6 gap-4 ${
                      isLastWide
                        ? "grid grid-cols-1 sm:grid-cols-2"
                        : "flex flex-col"
                    }`}
                  >
                    {group.skills.map((skill, idx) => (
                      <div
                        key={skill.name}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">
                            {skill.name}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${styles.badge}`}
                          >
                            {skill.tag}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{
                                duration: 0.85,
                                delay: idx * 0.08,
                                ease: PREMIUM_EASE,
                              }}
                              style={{ width: `${skill.level}%` }}
                              className={`h-full origin-left rounded-full bg-gradient-to-r ${styles.bar}`}
                            />
                          </div>
                          <span className="w-9 text-right font-mono text-xs text-[#94A3B8]">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
