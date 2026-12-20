"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

import { BootSequence } from "@/components/boot-sequence";
import { CommandPalette } from "@/components/command-palette";
import { CustomCursor } from "@/components/custom-cursor";
import { RevealObserver } from "@/components/reveal-observer";

export function SiteEffects({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.095,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        anchors: { offset: 0 },
        autoRaf: true,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
      <div className="site-grain" aria-hidden="true" />
      <RevealObserver />
      <CustomCursor />
      <CommandPalette />
      <BootSequence />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0a0a0a",
            border: "1px solid rgba(255,255,255,0.14)",
            color: "#f2efe9",
            fontFamily: "var(--font-geist), sans-serif",
          },
        }}
      />
    </ReactLenis>
  );
}
