"use client";

import { createElement, type CSSProperties, type ReactNode } from "react";

type Tag = "div" | "li" | "article" | "section" | "p" | "span" | "h2" | "h3";

/** Attaches a one-shot IntersectionObserver via a callback ref (cleanup runs on unmount). */
function observeOnce(el: HTMLElement | null) {
  if (!el) return;
  if (!("IntersectionObserver" in window)) {
    el.dataset.in = "true";
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        el.dataset.in = "true";
        io.disconnect();
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  io.observe(el);
  return () => io.disconnect();
}

/**
 * Scroll-triggered reveal.
 * - Content is fully visible without JS (the `.js` class gates the hidden state).
 * - `variant="split"` is for headlines built with <SplitText>.
 * - Reduced motion is handled in CSS (everything simply appears).
 */
export function Reveal({
  as = "div",
  variant = "fade",
  delay = 0,
  eager = false,
  className = "",
  children,
}: {
  as?: Tag;
  variant?: "fade" | "split";
  delay?: number;
  /** Above-the-fold: animate with pure CSS on load (no JS/hydration dependency, so LCP is not delayed). */
  eager?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return createElement(
    as,
    {
      ref: eager ? undefined : observeOnce,
      className: `${variant === "split" ? (eager ? "split split-eager" : "split") : eager ? "reveal-eager" : "reveal"} ${className}`.trim(),
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
