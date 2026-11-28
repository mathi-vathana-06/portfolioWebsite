"use client";

import { useEffect, useState } from "react";

interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMousePosition(disabled = false): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    if (disabled) return;

    let frameId: number | null = null;

    const handleMouseMove = (event: MouseEvent) => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        const { innerWidth, innerHeight } = window;
        setPosition({
          x: event.clientX,
          y: event.clientY,
          normalizedX: innerWidth > 0 ? (event.clientX / innerWidth - 0.5) * 2 : 0,
          normalizedY: innerHeight > 0 ? (event.clientY / innerHeight - 0.5) * 2 : 0,
        });
        frameId = null;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [disabled]);

  return position;
}
