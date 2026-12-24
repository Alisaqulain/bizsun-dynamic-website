"use client";

import { useCallback, useRef, type MouseEvent } from "react";

/**
 * Returns a mousemove handler that writes the pointer position (relative to the element)
 * into two CSS custom properties — batched to at most one style write per animation frame.
 */
export function usePointerVars<T extends HTMLElement>(xVar: string, yVar: string) {
  const ref = useRef<T>(null);
  const frame = useRef(0);
  const pos = useRef({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: MouseEvent<T>) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty(xVar, `${pos.current.x - rect.left}px`);
        el.style.setProperty(yVar, `${pos.current.y - rect.top}px`);
      });
    },
    [xVar, yVar]
  );

  return { ref, onMouseMove };
}
