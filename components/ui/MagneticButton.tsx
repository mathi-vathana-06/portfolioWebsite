"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "./GlassCard";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface MagneticButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  download?: boolean | string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function MagneticButton({
  children,
  variant = "primary",
  href,
  download,
  onClick,
  type = "button",
  disabled = false,
  className,
  ariaLabel,
  target,
  rel,
}: MagneticButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const triggerRipple = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
    onClick?.(event);
  };

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      "bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] text-white btn-glow-pulse hover:brightness-110 border border-white/20",
    secondary:
      "bg-white/[0.08] text-white border border-white/15 hover:bg-white/[0.14] hover:border-[#06B6D4]/50 hover:shadow-[0_0_28px_rgba(6,182,212,0.22)] backdrop-blur-md",
    ghost:
      "bg-transparent text-[#94A3B8] hover:text-white border border-white/10 hover:border-white/25 hover:bg-white/[0.06]",
  };

  const sharedClasses = cn(
    "relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    variantClasses[variant],
    className
  );

  const rippleLayer = (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/30"
        />
      ))}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onClick={triggerRipple}
        className={sharedClasses}
        aria-label={ariaLabel}
        target={target}
        rel={rel}
      >
        {rippleLayer}
        <span className="relative z-10 inline-flex items-center gap-2.5">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={triggerRipple}
      className={sharedClasses}
      aria-label={ariaLabel}
    >
      {rippleLayer}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </button>
  );
}
