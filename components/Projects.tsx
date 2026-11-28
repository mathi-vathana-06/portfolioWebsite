"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Figma, Github } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/constants";
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import { MagneticButton } from "./ui/MagneticButton";
import { ProjectModal } from "./ui/ProjectModal";
import { SectionHeader } from "./ui/SectionHeader";
import { TiltCard } from "./ui/TiltCard";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="projects-heading">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured"
            highlight="Projects & Case Studies"
            description="Four flagship interfaces crafted with systems thinking, custom motion choreography, and production-ready architecture."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              variants={fadeInUp}
              className="h-full"
            >
              <TiltCard
                glowColor={
                  index % 2 === 0
                    ? "rgba(79, 70, 229, 0.24)"
                    : "rgba(6, 182, 212, 0.22)"
                }
                className="flex h-full flex-col p-5 sm:p-7"
              >
                {/* Custom Illustration Container */}
                <div className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B1120]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-transparent to-transparent"
                  />
                  <div className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#0B1120]/75 px-3 py-1 font-mono text-[11px] font-medium text-[#06B6D4] backdrop-blur-md">
                    0{index + 1} · {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-6 flex flex-1 flex-col">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {project.summary}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-xs text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Mini Metrics Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="text-sm font-bold text-white">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-[#94A3B8]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    <MagneticButton
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      className="px-4 py-2.5 text-xs sm:text-sm"
                    >
                      {project.codeLabel === "Figma" ? (
                        <Figma className="h-4 w-4 text-[#7C3AED]" />
                      ) : (
                        <Github className="h-4 w-4 text-white" />
                      )}
                      {project.codeLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                    </MagneticButton>

                    <MagneticButton
                      type="button"
                      variant="primary"
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <Eye className="h-4 w-4" />
                      Live Demo
                    </MagneticButton>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
