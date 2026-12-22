"use client";

import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

/**
 * Toast notifications and a hydration marker used by end-to-end tests.
 * Page motion is handled with CSS and respects reduced-motion preferences.
 */
export function SiteEffects({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    return () => {
      delete document.documentElement.dataset.hydrated;
    };
  }, []);

  return (
    <>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--bg-elevated)",
            border: "1px solid var(--line-strong)",
            color: "var(--ink)",
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            borderRadius: "10px",
          },
        }}
      />
      {children}
    </>
  );
}
