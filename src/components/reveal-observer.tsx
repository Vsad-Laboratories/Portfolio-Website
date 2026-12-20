"use client";

import { useEffect } from "react";

/**
 * Progressive scroll reveals. The `reveal-ready` class is only added after
 * hydration on devices without reduced-motion, so content is never hidden if
 * JavaScript fails to load.
 */
export function RevealObserver() {
  useEffect(() => {
    const html = document.documentElement;
    // Signals that client components are hydrated (used by e2e tests and debugging).
    html.dataset.hydrated = "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    html.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );

    const targets = document.querySelectorAll("[data-reveal]");
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      html.classList.remove("reveal-ready");
      delete html.dataset.hydrated;
    };
  }, []);

  return null;
}
