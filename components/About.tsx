"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Compass, Cpu, Sparkles } from "lucide-react";
import { ABOUT_SKILL_PILLS, ABOUT_STATS } from "@/lib/constants";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeader } from "./ui/SectionHeader";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reducedMotion, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeader
            eyebrow="About Me"
            title="Designing With Empathy,"
            highlight="Engineering With Precision"
            description="Where thoughtful UI/UX architecture meets clean, scalable React & Next.js frontend engineering."
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative & Design Principles */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-6"
          >
            <GlassCard className="p-7 sm:p-9">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4F46E5]/35 bg-[#4F46E5]/15 px-3.5 py-1 text-xs font-medium text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#06B6D4]" />
                Frontend Developer &amp; UI/UX Designer
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Turning complex product requirements into effortless interfaces.
              </h3>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#94A3B8]">
                <p>
                  With <strong className="text-white">2+ years</strong> of hands-on
                  experience across product design and modern frontend engineering,
                  I specialize in building cohesive digital experiences from initial
                  Figma wireframes all the way to production-ready Next.js code.
                </p>
                <p>
                  I care deeply about{" "}
                  <strong className="text-white">pixel-perfect UI</strong>,{" "}
                  <strong className="text-white">user-centered UX</strong>, and{" "}
                  <strong className="text-white">tokenized design systems</strong>{" "}
                  backed by modular TypeScript architecture—ensuring every
                  interaction feels crisp, accessible, and remarkably fast.
                </p>
              </div>

              {/* Three Pillars */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <Compass className="h-5 w-5 text-[#06B6D4]" />
                  <div className="mt-2.5 text-sm font-semibold text-white">
                    User-First UX
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Clear user flows &amp; intuitive hierarchy
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <Cpu className="h-5 w-5 text-[#7C3AED]" />
                  <div className="mt-2.5 text-sm font-semibold text-white">
                    Design Systems
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Reusable tokens &amp; Figma parity
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <Code className="h-5 w-5 text-[#4F46E5]" />
                  <div className="mt-2.5 text-sm font-semibold text-white">
                    Clean Frontend
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Modular React &amp; 95+ Lighthouse
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Column: Animated Stats & Core Skill Pills */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            {/* 2x2 Animated Counter Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {ABOUT_STATS.map((stat) => (
                <motion.div key={stat.label} variants={fadeInUp}>
                  <GlassCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1">
                    <div className="bg-gradient-to-r from-white via-white to-[#06B6D4] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-2 text-base font-semibold text-white">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {stat.detail}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            {/* Skill Pills */}
            <GlassCard className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/90">
                  Core Specializations
                </h3>
                <span className="font-mono text-xs text-[#06B6D4]">
                  Design × Code
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {ABOUT_SKILL_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#06B6D4]/60 hover:bg-[#4F46E5]/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
