"use client";

import React, { useEffect, useRef } from "react";

const HOLD_MS = 2600;
const DELETE_MS = 28;
const TYPE_MS = 55;

type Props = {
  /** Shown one after another. The first one is also what the server renders. */
  phrases: string[];
  className?: string;
};

/**
 * Types the phrases out one after another, like a terminal. The text is
 * written straight into the DOM, so typing never re-renders React.
 *
 * - The first phrase is in the HTML from the server (search engines, no-JS,
 *   and the first paint do not wait for any script).
 * - Screen readers get the whole list once, from a visually hidden copy.
 * - It stays still for visitors who prefer reduced motion, and it pauses while
 *   the tab is hidden or the element is off screen.
 */
export default function Typewriter({ phrases, className }: Props) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || phrases.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inView = true;
    let waiting: (() => void) | null = null;

    const isActive = () => inView && document.visibilityState === "visible";
    const wake = () => {
      if (isActive() && waiting) {
        const resume = waiting;
        waiting = null;
        resume();
      }
    };

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });
    const untilActive = () =>
      isActive()
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            waiting = resolve;
          });

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            wake();
          });
    observer?.observe(el);
    document.addEventListener("visibilitychange", wake);

    (async () => {
      let current = 0;
      while (!cancelled) {
        await sleep(HOLD_MS);
        await untilActive();
        if (cancelled) return;

        const old = phrases[current];
        for (let n = old.length - 1; n >= 0 && !cancelled; n--) {
          el.textContent = old.slice(0, n);
          await sleep(DELETE_MS);
        }

        current = (current + 1) % phrases.length;
        const next = phrases[current];
        for (let n = 1; n <= next.length && !cancelled; n++) {
          el.textContent = next.slice(0, n);
          await sleep(TYPE_MS);
        }
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      waiting?.();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
  }, [phrases]);

  return (
    <span className={className}>
      <span ref={textRef} aria-hidden="true">
        {phrases[0]}
      </span>
      <span className="sr-only">{phrases.join(", ")}</span>
    </span>
  );
}
