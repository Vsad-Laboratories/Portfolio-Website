"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

import { CustomCursor } from "@/components/custom-cursor";
import { RevealObserver } from "@/components/reveal-observer";

export function SiteEffects({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.35,
        anchors: { offset: 0 },
        autoRaf: true,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
      <RevealObserver />
      <CustomCursor />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0a0c10",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "#edeae4",
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: "13px",
          },
        }}
      />
    </ReactLenis>
  );
}
