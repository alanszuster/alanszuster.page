"use client";

import React, { useRef } from "react";

/**
 * A list whose items light up under the mouse. It only hands the pointer
 * position to the item under it (as the CSS variables --mx and --my); the
 * glow itself is plain CSS. One listener for the whole list, at most one
 * update per frame, and nothing at all for touch or pen input.
 */
export default function SpotlightList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const frame = useRef<number | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    const item = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-spotlight]"
    );
    if (!item) return;
    const { clientX, clientY } = e;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = item.getBoundingClientRect();
      item.style.setProperty("--mx", `${clientX - rect.left}px`);
      item.style.setProperty("--my", `${clientY - rect.top}px`);
      frame.current = null;
    });
  };

  return (
    <ul className={className} onPointerMove={onPointerMove}>
      {children}
    </ul>
  );
}
