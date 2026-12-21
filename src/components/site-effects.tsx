"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

import { CustomCursor } from "@/components/custom-cursor";
import { DeepField } from "@/components/deep-field";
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
      <DeepField />
      <div className="site-layer">{children}</div>
      <RevealObserver />
      <CustomCursor />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#090b0d",
            border: "1px solid rgba(243,241,234,0.16)",
            color: "#f3f1ea",
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: "13px",
          },
        }}
      />
    </ReactLenis>
  );
}
