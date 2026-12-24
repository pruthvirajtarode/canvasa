"use client";

import React, { useRef } from "react";
import type { AccentTone } from "@/data/site";

const GLOW_COLORS: Record<AccentTone, string> = {
  blue: "rgba(0, 163, 238, 0.16)",
  magenta: "rgba(244, 37, 98, 0.14)",
  yellow: "rgba(255, 194, 34, 0.14)",
  ink: "rgba(148, 163, 184, 0.14)",
};

export function SpotlightCard({
  children,
  accent = "blue",
  className = "",
}: {
  children: React.ReactNode;
  accent?: AccentTone;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      data-card-accent={accent}
      className={`studio-card group relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), ${GLOW_COLORS[accent]}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
