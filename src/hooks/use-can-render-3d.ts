"use client";

import { useEffect, useState } from "react";

export function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!context) return false;
    const lose = (context as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Only loads WebGL on real desktops with a fine pointer and no reduced-motion
 * preference. Phones and reduced-motion users get the captured poster instead.
 */
export function useCanRender3D(minWidth = 768): boolean {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const widthQuery = window.matchMedia(`(min-width: ${minWidth}px)`);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const update = () => {
      const next =
        widthQuery.matches &&
        !motionQuery.matches &&
        pointerQuery.matches &&
        supportsWebGL();
      setCanRender(next);
    };

    update();
    widthQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);

    return () => {
      widthQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
    };
  }, [minWidth]);

  return canRender;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
