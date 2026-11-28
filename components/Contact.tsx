"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Dribbble,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS, type SocialLink } from "@/lib/constants";
import {
  slideInLeft,
  slideInRight,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import { GlassCard } from "./ui/GlassCard";
import { MagneticButton } from "./ui/MagneticButton";
import { SectionHeader } from "./ui/SectionHeader";

const SOCIAL_ICONS: Record<SocialLink["iconName"], typeof Linkedin> = {
  Linkedin,
  Github,
  Dribbble,
  Mail,
};

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle"
  );

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please provide a brief subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please share at least a few words about your project.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("submitted");
      setForm(INITIAL_FORM);
    }, 650);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's Build Something"
            highlight="Extraordinary Together"
            description="Looking for a Frontend Developer & UI/UX Designer to elevate your product, design system, or web experience? Reach out directly."
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Form */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7"
          >
            <GlassCard className="p-6 sm:p-9">
              {status === "submitted" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/15 shadow-[0_0_32px_rgba(6,182,212,0.3)]">
                    <CheckCircle2 className="h-8 w-8 text-[#06B6D4]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Message Received!
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#94A3B8]">
                    Thank you for reaching out to {SITE_CONFIG.name}. Your inquiry
                    has been prepared—I typically reply within 24 hours.
                  </p>
                  <MagneticButton
                    type="button"
                    variant="secondary"
                    onClick={() => setStatus("idle")}
                    className="mt-6"
                  >
                    Send Another Message
                  </MagneticButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/90"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition focus:border-[#06B6D4] focus:outline-none"
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/90"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition focus:border-[#06B6D4] focus:outline-none"
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Product UI/UX Redesign or Frontend Role"
                      value={form.subject}
                      onChange={(e) => {
                        setForm({ ...form, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B1120]/70 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition focus:border-[#06B6D4] focus:outline-none"
                    />
                    {errors.subject ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your product goals, timeline, or open team role..."
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className="w-full resize-none rounded-xl border border-white/15 bg-[#0B1120]/70 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition focus:border-[#06B6D4] focus:outline-none"
                    />
                    {errors.message ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <MagneticButton
                    type="submit"
                    variant="primary"
                    disabled={status === "submitting"}
                    className="w-full py-4 text-sm sm:w-auto sm:px-8"
                  >
                    <Send className="h-4 w-4" />
                    {status === "submitting" ? "Sending Message..." : "Send Message"}
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </motion.div>

          {/* Right: Social Links & Glass Contact Card */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <GlassCard animatedBorder className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/35 bg-[#06B6D4]/10 px-3 py-1 font-mono text-xs text-[#06B6D4]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Available Now
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">
                  24h Response
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                {SITE_CONFIG.name}
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                {SITE_CONFIG.role} · {SITE_CONFIG.experience}
              </p>

              <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <div className="text-xs uppercase tracking-wider text-[#94A3B8]">
                  Direct Email
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-medium text-white transition hover:text-[#06B6D4]"
                >
                  {SITE_CONFIG.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </GlassCard>

            {/* Social Links Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.iconName];
                const isExternal = item.href.startsWith("http");

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="glass-panel group flex items-center justify-between gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#06B6D4]/45"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white transition-colors group-hover:border-[#06B6D4]/40 group-hover:text-[#06B6D4]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#94A3B8]">
                          {item.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
