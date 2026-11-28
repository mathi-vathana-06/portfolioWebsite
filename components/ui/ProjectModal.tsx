"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Figma, Github, X } from "lucide-react";
import type { ProjectItem } from "@/lib/constants";
import { PREMIUM_EASE } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1120]/80 p-4 backdrop-blur-lg sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: PREMIUM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4]">
              {project.category}
            </span>
            <h3
              id={`modal-title-${project.id}`}
              className="mt-2 pr-10 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B1120]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 text-center"
                >
                  <div className="text-lg font-bold text-white sm:text-xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-[#94A3B8]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#94A3B8]">
              {project.summary}
            </p>

            <div className="mt-5">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">
                Key Architecture & UX Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-xs text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
              <MagneticButton
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                {project.codeLabel === "Figma" ? (
                  <Figma className="h-4 w-4" />
                ) : (
                  <Github className="h-4 w-4" />
                )}
                View on {project.codeLabel}
              </MagneticButton>
              <MagneticButton
                href="#contact"
                onClick={onClose}
                variant="primary"
              >
                <ExternalLink className="h-4 w-4" />
                Request Full Case Walkthrough
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
