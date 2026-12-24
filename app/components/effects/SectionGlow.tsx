"use client";

import type { ReactNode } from "react";
import { usePointerVars } from "./usePointerVars";

type GlowVariant = "green" | "orange" | "blue" | "mixed";

type SectionGlowProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: GlowVariant;
};

/** Section wrapper with ambient orbs + mouse-follow background lighting */
export default function SectionGlow({
  children,
  className = "",
  id,
  variant = "green",
}: SectionGlowProps) {
  const { ref, onMouseMove } = usePointerVars<HTMLElement>("--sx", "--sy");

  return (
    <section
      ref={ref}
      id={id}
      onMouseMove={onMouseMove}
      className={`section-glow section-glow--${variant} ${className}`}
    >
      <div className="section-glow-orbs" aria-hidden="true">
        <span className="section-orb section-orb-a" />
        <span className="section-orb section-orb-b" />
      </div>
      <div className="section-glow-spotlight" aria-hidden="true" />
      <div className="section-glow-grid" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/** Small interactive element with hover lighting */
export function HoverLight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, onMouseMove } = usePointerVars<HTMLDivElement>("--hx", "--hy");

  return (
    <div ref={ref} onMouseMove={onMouseMove} className={`hover-light ${className}`}>
      <div className="hover-light-glow" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
