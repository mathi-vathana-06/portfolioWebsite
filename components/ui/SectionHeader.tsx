"use client";

import { motion } from "framer-motion";
import { fadeInUp, VIEWPORT_CONFIG } from "@/lib/animations";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={isCentered ? "mx-auto mb-14 max-w-2xl text-center" : "mb-12 max-w-2xl text-left"}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-1.5 backdrop-blur-md ${
          isCentered ? "mx-auto" : ""
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_10px_#06B6D4]" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#06B6D4]">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
        {title}{" "}
        {highlight ? (
          <span className="bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
            {highlight}
          </span>
        ) : null}
      </h2>

      <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
