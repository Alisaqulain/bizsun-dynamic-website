"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

const LINK_DIST = 120;
const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
const FRAME_MS = 1000 / 30; // particles move slowly — 30fps looks identical and halves the cost

/** Full-page background: 3D scene (desktop) + orbs + particle network */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [show3D, setShow3D] = useState(false);

  // Load the WebGL scene only on capable desktop screens, after the page is idle.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (reduce || !desktop) return;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setShow3D(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setShow3D(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let last = 0;
    let running = true;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const count = width < 768 ? 28 : 55;
    const px = new Float32Array(count);
    const py = new Float32Array(count);
    const vx = new Float32Array(count);
    const vy = new Float32Array(count);
    const pr = new Float32Array(count);
    const po = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      px[i] = Math.random() * width;
      py[i] = Math.random() * height;
      vx[i] = (Math.random() - 0.5) * 0.6; // doubled because we step at 30fps
      vy[i] = (Math.random() - 0.5) * 0.6;
      pr[i] = Math.random() * 1.5 + 0.5;
      po[i] = Math.random() * 0.35 + 0.08;
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      for (let i = 0; i < count; i++) {
        const x = px[i];
        const y = py[i];
        for (let j = i + 1; j < count; j++) {
          const dx = x - px[j];
          const dy = y - py[j];
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST_SQ) {
            ctx.strokeStyle = `rgba(100,203,113,${0.05 * (1 - Math.sqrt(d2) / LINK_DIST)})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(px[j], py[j]);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(100,203,113,${po[i]})`;
        ctx.beginPath();
        ctx.arc(x, y, pr[i], 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (let i = 0; i < count; i++) {
        px[i] += vx[i];
        py[i] += vy[i];
        if (px[i] < 0 || px[i] > width) vx[i] *= -1;
        if (py[i] < 0 || py[i] > height) vy[i] *= -1;
      }
    };

    const loop = (t: number) => {
      if (!running) return;
      animId = requestAnimationFrame(loop);
      if (t - last < FRAME_MS) return;
      last = t;
      step();
      render();
    };

    if (reduce) render();
    else animId = requestAnimationFrame(loop);

    const onVis = () => {
      if (reduce) return;
      if (document.visibilityState === "hidden") {
        running = false;
        cancelAnimationFrame(animId);
      } else if (!running) {
        running = true;
        animId = requestAnimationFrame(loop);
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduce) render();
      }, 150);
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(animId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="animated-bg fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* 3D scene — desktop only, loaded when idle */}
      {show3D && (
        <div className="absolute inset-0 opacity-50 animate-[fadeIn_1.2s_ease-out]">
          <HeroScene />
        </div>
      )}

      {/* Gradient orbs */}
      <div className="orb orb-green animate-orb-1" />
      <div className="orb orb-orange animate-orb-2" />
      <div className="orb orb-blue animate-orb-3" />

      {/* Grid + particles */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40" />

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-[#050505]/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505]/80" />
    </div>
  );
}
