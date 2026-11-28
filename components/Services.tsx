"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Figma,
  Gauge,
  Layers,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/constants";
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeader } from "./ui/SectionHeader";

const SERVICE_ICONS: Record<ServiceItem["iconName"], typeof Code2> = {
  Code2,
  Figma,
  Layers,
  MonitorSmartphone,
  Sparkles,
  Gauge,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="services-heading">
          <SectionHeader
            eyebrow="Services"
            title="How I Help Teams"
            highlight="Ship Better Products"
            description="Focused design and frontend engineering engagements built around clarity, responsiveness, and measurable performance."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];

            return (
              <motion.div key={service.id} variants={fadeInUp}>
                <GlassCard className="group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 sm:p-7">
                  {/* Top Accent Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                    style={{ backgroundColor: service.accent }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        boxShadow: `0 0 24px ${service.accent}33`,
                      }}
                    >
                      <Icon
                        className="h-6 w-6"
                        style={{ color: service.accent }}
                      />
                    </div>
                    <a
                      href="#contact"
                      aria-label={`Inquire about ${service.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#94A3B8] transition-all duration-300 group-hover:border-[#06B6D4]/50 group-hover:bg-[#06B6D4]/15 group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="relative z-10 mt-6 text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="relative z-10 mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                    {service.description}
                  </p>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/85"
                      >
                        {item}
                      </span>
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
