"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

/**
 * SITE EFFECTS
 * Lenis smooth scrolling, toast notifications, and a hydration marker
 * used by end-to-end tests. Motion preferences are honored by Lenis.
 */
export function SiteEffects({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    return () => {
      delete document.documentElement.dataset.hydrated;
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.35,
        anchors: true,
        autoRaf: true,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            color: "var(--text-primary)",
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
          },
        }}
      />
      {children}
    </ReactLenis>
  );
}
