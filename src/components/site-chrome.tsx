"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

import { navItems } from "@/content/profile";
import { cn } from "@/lib/utils";

type Star = {
  x: number;
  y: number;
  r: number;
  o: number;
  tone: "ivory" | "accent" | "warm";
  twinkle: boolean;
  dur: number;
  delay: number;
  layer: 0 | 1 | 2;
};

function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic field: same stars on server and client, no hydration drift. */
const STARS: Star[] = (() => {
  const rand = mulberry32(20261222);
  return Array.from({ length: 88 }, (_, index) => {
    const bright = rand();
    const toneRoll = index % 11;
    return {
      x: Math.round(rand() * 1000 * 10) / 10,
      y: Math.round(rand() * 1000 * 10) / 10,
      r: Math.round((0.45 + bright * bright * 1.35) * 100) / 100,
      o: Math.round((0.22 + rand() * 0.58) * 100) / 100,
      tone: toneRoll === 0 ? "accent" : toneRoll === 5 ? "warm" : "ivory",
      twinkle: index % 3 === 0,
      dur: Math.round((4.5 + rand() * 7) * 10) / 10,
      delay: Math.round(-rand() * 12 * 10) / 10,
      layer: (index % 3) as 0 | 1 | 2,
    };
  });
})();

const STAR_COLOR: Record<Star["tone"], string> = {
  ivory: "#f4f3f0",
  accent: "#9edfc5",
  warm: "#f0dfc8",
};

const RAIL_SECTIONS = [
  { id: "top", index: "00", label: "Overview" },
  ...navItems.map((item, index) => ({
    id: item.id,
    index: String(index + 1).padStart(2, "0"),
    label: item.label,
  })),
  { id: "contact", index: "05", label: "Contact" },
];

export function SiteChrome() {
  return (
    <>
      <Backdrop />
      <ScrollChrome />
    </>
  );
}

function Backdrop() {
  const reduce = useReducedMotion() ?? false;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 42, damping: 20, mass: 0.8 });
  const sy = useSpring(py, { stiffness: 42, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      px.set((event.clientX / window.innerWidth - 0.5) * 26);
      py.set((event.clientY / window.innerHeight - 0.5) * 18);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-glow" />
      <motion.div
        className="backdrop-stars-wrap"
        style={reduce ? undefined : { x: sx, y: sy }}
      >
        <svg
          className="backdrop-stars"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {[0, 1, 2].map((layer) => (
            <g
              key={layer}
              className={`star-layer star-layer-${layer}`}
              style={
                {
                  animationDuration: `${[74, 56, 40][layer]}s`,
                  animationDelay: `${[-18, -9, -26][layer]}s`,
                } as CSSProperties
              }
            >
              {STARS.filter((star) => star.layer === layer).map((star, index) => (
                <circle
                  key={index}
                  cx={star.x}
                  cy={star.y}
                  r={star.r}
                  fill={STAR_COLOR[star.tone]}
                  className={star.twinkle ? "star star-twinkle" : "star"}
                  opacity={star.o}
                  style={
                    star.twinkle
                      ? ({
                          "--star-o": star.o,
                          animationDuration: `${star.dur}s`,
                          animationDelay: `${star.delay}s`,
                        } as CSSProperties)
                      : undefined
                  }
                />
              ))}
            </g>
          ))}

          {/* A few instrument glints for depth */}
          {[
            [186, 148, 7],
            [742, 96, 9],
            [858, 512, 6],
            [420, 842, 8],
            [92, 646, 6],
          ].map(([x, y, size], index) => (
            <g key={index} stroke="rgba(244,243,240,0.34)" strokeWidth="0.9">
              <line x1={x - size} y1={y} x2={x + size} y2={y} />
              <line x1={x} y1={y - size} x2={x} y2={y + size} />
              <circle cx={x} cy={y} r="1.7" fill="#f4f3f0" stroke="none" opacity="0.8" />
            </g>
          ))}
        </svg>
      </motion.div>
      <div className="backdrop-vignette" />
      <div className="backdrop-grain" />
    </div>
  );
}

function ScrollChrome() {
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("top");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 8) {
        setActive("contact");
        return;
      }

      let current = "top";
      for (const section of RAIL_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 150) {
          current = section.id;
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={barRef} className="scroll-progress-bar" />
      </div>

      <nav className="section-rail" aria-label="Section index">
        <ol className="rail-list">
          {RAIL_SECTIONS.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={cn("rail-link", isActive && "is-active")}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span className="rail-index" aria-hidden="true">
                    {section.index}
                  </span>
                  <span className="rail-label">{section.label}</span>
                  <span className="rail-dot" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
