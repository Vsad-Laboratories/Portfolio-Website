"use client";

import { useEffect, useState } from "react";

const LINES = ["15 DIVISIONS", "08 PUBLIC BUILDS", "30+ PRIVATE BUILDS", "01 OWNER"];

/**
 * First-visit-only boot card. A tiny inline script in layout.tsx adds
 * `.skip-boot` before paint for repeat visits and reduced-motion users, and
 * the CSS animation dismisses it even if hydration is slow.
 */
export function BootSequence() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("skip-boot")) {
      setVisible(false);
      return;
    }

    html.classList.add("boot-lock");
    try {
      sessionStorage.setItem("vsad-booted", "1");
    } catch {
      // Storage can be blocked; the animation still dismisses itself.
    }

    const timer = window.setTimeout(() => {
      html.classList.remove("boot-lock");
      setVisible(false);
    }, 1750);

    return () => {
      window.clearTimeout(timer);
      html.classList.remove("boot-lock");
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="boot-screen" aria-hidden="true">
      <div className="flex w-[min(84vw,420px)] flex-col items-center text-center">
        <div className="mono-label text-[var(--ember)]">VSADLABS // SYSTEM BOOT</div>
        <div className="mt-5 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-[var(--ink)]">
          Vsad<span className="text-[var(--ember)]">Labs</span>
        </div>
        <div className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[#8d8a84]">
          Vortex Systems and Defenses
        </div>
        <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full w-full origin-left bg-[var(--ember)]"
            style={{ animation: "boot-bar 1.12s cubic-bezier(0.65, 0, 0.35, 1) forwards" }}
          />
        </div>
        <div className="mt-4 grid w-full grid-cols-2 gap-x-4 gap-y-1 text-left font-mono text-[10px] tracking-[0.12em] text-[#8f8c85] sm:grid-cols-4">
          {LINES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
