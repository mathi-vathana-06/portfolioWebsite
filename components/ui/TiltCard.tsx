"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "./GlassCard";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function TiltCard({
  children,
  className,
  maxTilt = 8,
  glowColor = "rgba(79, 70, 229, 0.25)",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)"
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - relY) * maxTilt * 2;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(-6px)`
    );
    setSpotlight({
      x: relX * 100,
      y: relY * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)"
    );
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reducedMotion ? undefined : transform,
        transition:
          "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease",
      }}
      className={cn(
        "glass-panel group relative overflow-hidden rounded-3xl will-change-transform hover:border-white/25 hover:shadow-[0_24px_64px_rgba(11,17,32,0.75)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
