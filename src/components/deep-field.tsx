"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  base: number;
  amp: number;
  speed: number;
  phase: number;
  tone: number;
};

/**
 * Sparse, calm starfield on a fixed canvas. Device-pixel-ratio aware, paused
 * entirely for reduced-motion visitors (drawn once, no animation loop).
 */
export function DeepField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    let resizeTimer = 0;

    const build = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));

      const count = Math.min(230, Math.max(90, Math.round((width * height) / 10500)));
      let seed = 0x51a7c0de;
      const rand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      stars = Array.from({ length: count }, () => ({
        x: rand() * width,
        y: rand() * height,
        r: 0.35 + Math.pow(rand(), 3) * 1.25,
        base: 0.12 + rand() * 0.34,
        amp: 0.06 + rand() * 0.22,
        speed: 0.25 + rand() * 0.9,
        phase: rand() * Math.PI * 2,
        tone: rand(),
      }));
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = reduced
          ? 1
          : 0.72 + 0.28 * Math.sin(time * 0.001 * star.speed + star.phase);
        const alpha = Math.min(0.85, Math.max(0.04, star.base + star.amp * ((twinkle - 0.72) / 0.28)));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle =
          star.tone > 0.84
            ? `rgba(188, 235, 217, ${alpha})`
            : `rgba(243, 241, 234, ${alpha})`;
        ctx.fill();
      }
      raf = reduced ? 0 : window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      draw(reduced ? 0 : performance.now());
    };

    build();
    start();

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        start();
      }, 140);
    };
    const onMotion = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      start();
    };

    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotion);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="deep-field" aria-hidden="true">
      <div className="deep-field-band" />
      <div className="deep-field-glow deep-field-glow-a" />
      <div className="deep-field-glow deep-field-glow-b" />
      <canvas ref={canvasRef} />
    </div>
  );
}
