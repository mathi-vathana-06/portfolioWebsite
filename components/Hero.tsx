"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Download,
  Layers,
  Mail,
  Sparkles,
} from "lucide-react";
import { HERO_FLOATING_TECH, SITE_CONFIG } from "@/lib/constants";
import { fadeInUp, PREMIUM_EASE, staggerContainer } from "@/lib/animations";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "./ui/GlassCard";
import { MagneticButton } from "./ui/MagneticButton";

const HeroCanvas = dynamic(
  () => import("./ui/HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

function TypingTitle() {
  const reducedMotion = useReducedMotion();
  const titles = SITE_CONFIG.typingTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState<string>(titles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(titles[0]);
      return;
    }

    const current = titles[titleIndex];
    let timeoutId: number;

    if (!deleting && displayed === current) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1750);
    } else if (deleting && displayed === "") {
      setDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      const nextLength = deleting ? displayed.length - 1 : displayed.length + 1;
      timeoutId = window.setTimeout(
        () => setDisplayed(current.slice(0, nextLength)),
        deleting ? 36 : 62
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [deleting, displayed, reducedMotion, titleIndex, titles]);

  return (
    <span className="inline-flex min-h-[2.25rem] items-center font-mono text-lg font-medium text-[#06B6D4] sm:text-xl lg:text-2xl">
      <span>{displayed}</span>
      {!reducedMotion ? (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[#06B6D4]"
        />
      ) : null}
    </span>
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition(reducedMotion);

  const parallaxStyle = (strength: number) =>
    reducedMotion
      ? undefined
      : {
          transform: `translate3d(${(mouse.normalizedX * strength).toFixed(1)}px, ${(
            mouse.normalizedY * strength
          ).toFixed(1)}px, 0)`,
          transition: "transform 180ms ease-out",
        };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative isolate flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden pt-8 pb-20 sm:pt-12 lg:py-20"
    >
      {/* Background Aurora, Blobs & Three.js Particle Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />

        {/* Aurora Gradient Mesh */}
        <div
          style={parallaxStyle(-18)}
          className="animate-blob absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#4F46E5]/30 blur-[110px] sm:h-[540px] sm:w-[540px]"
        />
        <div
          style={parallaxStyle(20)}
          className="animate-blob-delayed absolute top-1/4 -right-24 h-[380px] w-[380px] rounded-full bg-[#7C3AED]/28 blur-[115px] sm:h-[500px] sm:w-[500px]"
        />
        <div
          style={parallaxStyle(12)}
          className="animate-blob absolute -bottom-32 left-1/3 h-[340px] w-[340px] rounded-full bg-[#06B6D4]/20 blur-[115px]"
        />
      </div>

      <HeroCanvas mouseX={mouse.normalizedX} mouseY={mouse.normalizedY} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6"
        >
          <motion.div
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06B6D4] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#06B6D4]" />
            </span>
            <span className="text-xs font-medium tracking-wide text-white/90">
              {SITE_CONFIG.experience} Experience · {SITE_CONFIG.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-white via-[#E2E8F0] to-[#06B6D4] bg-clip-text text-transparent">
              {SITE_CONFIG.name}
            </span>
          </motion.h1>

          <motion.div variants={fadeInUp} className="mt-4 flex items-center gap-2">
            <span className="font-mono text-sm text-[#94A3B8]">&gt;_</span>
            <TypingTitle />
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {SITE_CONFIG.heroBio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href="/resume.pdf"
              download="Mathivathana_S_Resume.pdf"
              variant="secondary"
            >
              <Download className="h-4 w-4 text-[#06B6D4]" />
              Download Resume
            </MagneticButton>

            <MagneticButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" />
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Core Trust Bar */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/12 pt-6"
          >
            <div>
              <div className="text-xl font-bold text-white sm:text-2xl">2+ Yrs</div>
              <div className="text-xs text-[#94A3B8]">Production Craft</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white sm:text-2xl">30+</div>
              <div className="text-xs text-[#94A3B8]">UI Screens Designed</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white sm:text-2xl">95+</div>
              <div className="text-xs text-[#94A3B8]">Lighthouse Target</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column — Design-to-Code Workspace & Glass Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: PREMIUM_EASE, delay: 0.15 }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <div
            style={parallaxStyle(14)}
            className="relative mx-auto w-full max-w-[520px] py-6 sm:px-6"
          >
            {/* Outer Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-6 -z-10 rounded-full bg-gradient-to-tr from-[#4F46E5]/35 via-[#7C3AED]/25 to-[#06B6D4]/30 blur-3xl"
            />

            {/* Main Glass Profile & Design-to-Code Workspace Card */}
            <GlassCard animatedBorder className="p-5 sm:p-7">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#EF4444]/80" />
                  <span className="h-3 w-3 rounded-full bg-[#F59E0B]/80" />
                  <span className="h-3 w-3 rounded-full bg-[#10B981]/80" />
                  <span className="ml-2 font-mono text-xs text-[#94A3B8]">
                    design-to-code.tsx
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/35 bg-[#06B6D4]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#06B6D4]">
                  <Sparkles className="h-3 w-3" />
                  WCAG AA
                </span>
              </div>

              {/* Profile Header inside Glass Card */}
              <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] font-mono text-base font-bold text-white shadow-[0_0_24px_rgba(79,70,229,0.5)]">
                    MS
                    <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0B1120] bg-emerald-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white sm:text-base">
                      {SITE_CONFIG.name}
                    </div>
                    <div className="text-xs text-[#94A3B8]">
                      {SITE_CONFIG.role}
                    </div>
                  </div>
                </div>
                <span className="hidden rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white/90 sm:inline-block">
                  2+ Yrs
                </span>
              </div>

              {/* Design-to-Code Split Illustration */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Design Canvas Panel */}
                <div className="rounded-2xl border border-white/12 bg-[#0B1120]/70 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Layers className="h-3.5 w-3.5 text-[#7C3AED]" />
                      Figma Tokens
                    </span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">
                      Auto-Layout
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-md bg-[#4F46E5]" />
                      <span className="h-4 w-4 rounded-md bg-[#7C3AED]" />
                      <span className="h-4 w-4 rounded-md bg-[#06B6D4]" />
                      <span className="ml-auto font-mono text-[10px] text-[#94A3B8]">
                        #0B1120
                      </span>
                    </div>
                    <div className="rounded-xl border border-dashed border-[#7C3AED]/50 bg-[#7C3AED]/10 p-2.5">
                      <div className="h-2 w-2/3 rounded-full bg-white/30" />
                      <div className="mt-2 flex gap-1.5">
                        <div className="h-6 flex-1 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]/80" />
                        <div className="h-6 w-10 rounded-lg border border-white/20 bg-white/10" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Code Panel */}
                <div className="rounded-2xl border border-white/12 bg-[#0B1120]/85 p-4 font-mono text-[11px] leading-relaxed">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-white">
                      <Code2 className="h-3.5 w-3.5 text-[#06B6D4]" />
                      Next.js UI
                    </span>
                    <span className="text-[10px] text-emerald-400">TSX</span>
                  </div>
                  <div className="text-[#94A3B8]">
                    <div>
                      <span className="text-[#7C3AED]">export const</span>{" "}
                      <span className="text-[#06B6D4]">HeroUI</span> = () =&gt; (
                    </div>
                    <div className="pl-3 text-white/85">
                      &lt;<span className="text-[#4F46E5]">GlassCard</span>{" "}
                      <span className="text-[#06B6D4]">glow</span>
                    </div>
                    <div className="pl-5 text-[#94A3B8]">
                      fps=&#123;<span className="text-emerald-400">60</span>&#125;
                    </div>
                    <div className="pl-3 text-white/85">/&gt;);</div>
                  </div>
                </div>
              </div>

              {/* Workspace Illustration SVG Footer */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/12 bg-gradient-to-r from-[#4F46E5]/15 via-[#7C3AED]/10 to-[#06B6D4]/15 px-4 py-3">
                <div className="text-xs text-[#94A3B8]">
                  <span className="font-semibold text-white">Pixel-Perfect</span>{" "}
                  Design System Sync
                </div>
                <div className="font-mono text-xs text-[#06B6D4]">100% Ready</div>
              </div>
            </GlassCard>

            {/* Floating Tech & Design Icons */}
            {HERO_FLOATING_TECH.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={
                  reducedMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, index % 2 === 0 ? -8 : 8, 0],
                      }
                }
                transition={
                  reducedMotion
                    ? { duration: 0.3 }
                    : {
                        opacity: { duration: 0.5, delay: 0.25 + index * 0.06 },
                        scale: { duration: 0.5, delay: 0.25 + index * 0.06 },
                        y: {
                          duration: 3.4 + (index % 3) * 0.7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
                style={{ left: tech.x, top: tech.y }}
                title={tech.name}
                className="glass-panel-subtle absolute z-20 hidden items-center gap-2 rounded-2xl px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.4)] sm:flex"
              >
                <Image
                  src={tech.icon}
                  alt={tech.name}
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
                <span className="font-mono text-[11px] font-medium text-white/90">
                  {tech.name}
                </span>
              </motion.div>
            ))}

            {/* Compact mobile/tablet stack badges for < 640px */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:hidden">
              {HERO_FLOATING_TECH.map((tech) => (
                <div
                  key={tech.name}
                  className="glass-panel-subtle inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5"
                >
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                  />
                  <span className="font-mono text-[11px] text-white/90">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
