"use client";

import { useEffect, useRef } from "react";

/** Global mouse-follow spotlight — updates at most once per frame, eased for a smooth trail. */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch devices and for users who prefer reduced motion.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let glowX = targetX, glowY = targetY;
    let trailX = targetX, trailY = targetY;
    let raf = 0;
    let active = false;

    const tick = () => {
      glowX += (targetX - glowX) * 0.12;
      glowY += (targetY - glowY) * 0.12;
      trailX += (targetX - trailX) * 0.25;
      trailY += (targetY - trailY) * 0.25;
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      if (trailRef.current) trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      // Stop the loop once everything has caught up with the cursor.
      if (Math.abs(targetX - glowX) < 0.3 && Math.abs(targetY - glowY) < 0.3) {
        active = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const move = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="cursor-layer pointer-events-none fixed top-0 left-0 z-[2] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-40 hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(100,203,113,0.2) 0%, rgba(255,144,0,0.08) 35%, transparent 65%)",
        }}
      />
      <div
        ref={trailRef}
        className="cursor-layer pointer-events-none fixed top-0 left-0 z-[2] -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full opacity-20 hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(255,144,0,0.25) 0%, transparent 70%)",
        }}
      />
      <div
        ref={ringRef}
        className="cursor-layer pointer-events-none fixed top-0 left-0 z-[3] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border border-brand-green/40 opacity-0 md:opacity-70 hidden md:block"
        style={{ boxShadow: "0 0 20px rgba(100,203,113,0.3)" }}
      />
    </>
  );
}
