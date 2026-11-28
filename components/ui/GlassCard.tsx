import type { ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: Array<string | undefined | null | false>): string {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  animatedBorder?: boolean;
  hoverGlow?: boolean;
}

export function GlassCard({
  children,
  className,
  animatedBorder = false,
  hoverGlow = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel relative rounded-3xl transition-all duration-300",
        animatedBorder && "animated-gradient-border",
        hoverGlow &&
          "hover:border-white/25 hover:shadow-[0_24px_60px_rgba(79,70,229,0.22)]",
        className
      )}
    >
      {children}
    </div>
  );
}
