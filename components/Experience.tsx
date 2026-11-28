"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { EXPERIENCE_DATA } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeader } from "./ui/SectionHeader";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".experience-milestone", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-timeline",
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeader
            eyebrow="Experience"
            title="2+ Years Building"
            highlight="Production Experiences"
            description={EXPERIENCE_DATA.summary}
          />
        </div>

        {/* Role Header Banner */}
        <GlassCard animatedBorder className="mb-12 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] shadow-[0_0_28px_rgba(79,70,229,0.45)]">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4]">
                  Current Focus &amp; Track Record
                </div>
                <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {EXPERIENCE_DATA.position}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  End-to-end UI/UX Design, Design Systems &amp; Modern React / Next.js Engineering
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-4 py-2 font-mono text-xs font-semibold text-[#06B6D4]">
                <Sparkles className="h-3.5 w-3.5" />
                {EXPERIENCE_DATA.experience} Experience
              </span>
              <span className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/90">
                Agile · Cross-Functional
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Timeline Phases */}
        <div className="experience-timeline relative pl-6 sm:pl-10">
          {/* Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-white/10 sm:left-4"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.timelinePhases.map((milestone, index) => (
              <div key={milestone.phase} className="experience-milestone relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[1.45rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#06B6D4] bg-[#0B1120] shadow-[0_0_16px_rgba(6,182,212,0.65)] sm:-left-[2.05rem]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                </span>

                <GlassCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#06B6D4]">
                      {milestone.phase}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-xs text-[#94A3B8]">
                      0{index + 1} · {milestone.period}
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
                    {milestone.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {milestone.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {milestone.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-sm leading-relaxed text-white/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* Complete Responsibilities Matrix */}
        <GlassCard className="mt-10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4">
            <h4 className="text-base font-bold text-white sm:text-lg">
              Core Responsibilities &amp; Impact
            </h4>
            <span className="font-mono text-xs text-[#94A3B8]">
              {EXPERIENCE_DATA.responsibilities.length} Key Pillars
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE_DATA.responsibilities.map((resp) => (
              <li
                key={resp}
                className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-[#94A3B8] transition-colors hover:border-white/20 hover:text-white"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}
