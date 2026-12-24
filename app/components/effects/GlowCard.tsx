"use client";

import type { ReactNode } from "react";
import { usePointerVars } from "./usePointerVars";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
};

/** Card with border + inner hover lighting glow */
export default function GlowCard({ children, className = "" }: GlowCardProps) {
  const { ref, onMouseMove } = usePointerVars<HTMLDivElement>("--mouse-x", "--mouse-y");

  return (
    <div ref={ref} onMouseMove={onMouseMove} className={`glow-card group ${className}`}>
      <div className="glow-card-border" aria-hidden="true" />
      <div className="glow-card-spotlight" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
