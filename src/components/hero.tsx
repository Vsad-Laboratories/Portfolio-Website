"use client";

import type { PointerEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

import { SiteButton } from "@/components/ui/button";
import { mailtoHref } from "@/content/profile";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Deterministic outer-dial tick marks (72 marks, every 5°). */
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const major = i % 6 === 0;
  const inner = major ? 236 : 244;
  const outer = 252;
  return {
    x1: Math.cos(angle) * inner,
    y1: Math.sin(angle) * inner,
    x2: Math.cos(angle) * outer,
    y2: Math.sin(angle) * outer,
    major,
  };
});

const MOTES = [
  { x: -150, y: 118, r: 2.4, duration: 5.5, delay: 0 },
  { x: 168, y: -124, r: 2, duration: 6.4, delay: 0.8 },
  { x: -92, y: -176, r: 1.8, duration: 7.2, delay: 1.6 },
  { x: 138, y: 168, r: 2.2, duration: 6, delay: 2.1 },
  { x: 48, y: -208, r: 1.6, duration: 5.2, delay: 1.1 },
  { x: -206, y: -42, r: 1.8, duration: 6.8, delay: 2.6 },
];

export function Hero() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap relative z-10">
        <div className="hero-grid">
          <div>
            <motion.p
              className="eyebrow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.05 }}
            >
              Independent R&amp;D lab
            </motion.p>

            <h1 id="hero-title" className="h1 hero-title">
              <span className="hero-line">
                <motion.span
                  className="hero-line-inner"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.12 }}
                >
                  Hard parts,
                </motion.span>
              </span>
              <span className="hero-line">
                <motion.span
                  className="hero-line-inner"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.22 }}
                >
                  built right<span className="dot">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="body-xl hero-lede"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.4 }}
            >
              VsadLabs is the independent R&amp;D lab of VSAD — Vortex Systems and
              Defenses. Compilers, neural systems, security software, and desktop
              tools, built end to end.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.52 }}
            >
              <SiteButton href="#work" variant="primary">
                Selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </SiteButton>

              <SiteButton
                href={mailtoHref("Hard problem for VsadLabs")}
                variant="secondary"
              >
                Start a conversation
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </SiteButton>
            </motion.div>

            <motion.p
              className="hero-meta"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.68 }}
            >
              <span className="status-dot" aria-hidden="true" />
              Open to hard problems and trial builds
            </motion.p>
          </div>

          <PulsarVisual reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

function PulsarVisual({ reduce }: { reduce: boolean }) {
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, { stiffness: 90, damping: 18, mass: 0.6 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 90, damping: 18, mass: 0.6 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateYTarget.set(px * 10);
    rotateXTarget.set(py * -8);
  };

  const handlePointerLeave = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
  };

  const spin = (duration: number, direction = 1) =>
    reduce
      ? {}
      : {
          animate: { rotate: direction * 360 },
          transition: { duration, repeat: Infinity, ease: "linear" as const },
        };

  const pulse = (duration: number, delay = 0) =>
    reduce
      ? {}
      : {
          animate: { opacity: [0.45, 1, 0.45] },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <figure className="hero-visual m-0">
      <div className="hero-visual-frame">
        <div className="hero-visual-glow" aria-hidden="true" />

        <motion.div
          className="hero-tilt"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            reduce
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformPerspective: 1200,
                }
          }
        >
          <svg
            viewBox="-280 -280 560 560"
            className="h-full w-full"
            role="img"
            aria-label="Schematic of a pulsar: a glowing core emitting two misaligned beams inside orbiting magnetic rings."
            fill="none"
          >
            <defs>
              <radialGradient id="pulsar-core" cx="42%" cy="36%" r="72%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="38%" stopColor="#d9f5e9" />
                <stop offset="72%" stopColor="#7fc7a9" />
                <stop offset="100%" stopColor="#4f9279" />
              </radialGradient>
              <radialGradient id="pulsar-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#9edfc5" stopOpacity="0.32" />
                <stop offset="46%" stopColor="#9edfc5" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="pulsar-beam-top"
                x1="0"
                y1="-16"
                x2="0"
                y2="-262"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#9edfc5" stopOpacity="0.62" />
                <stop offset="45%" stopColor="#9edfc5" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="pulsar-beam-bottom"
                x1="0"
                y1="16"
                x2="0"
                y2="262"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#9edfc5" stopOpacity="0.62" />
                <stop offset="45%" stopColor="#9edfc5" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
              </linearGradient>
              <pattern
                id="pulsar-grid"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
                x="-280"
                y="-280"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  stroke="rgba(244,243,240,0.05)"
                  strokeWidth="0.75"
                />
              </pattern>
              <radialGradient id="pulsar-grid-fade" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="62%" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
              <mask id="pulsar-grid-mask">
                <rect x="-280" y="-280" width="560" height="560" fill="url(#pulsar-grid-fade)" />
              </mask>
            </defs>

            {/* Grid + instrument dial */}
            <rect
              x="-274"
              y="-274"
              width="548"
              height="548"
              fill="url(#pulsar-grid)"
              mask="url(#pulsar-grid-mask)"
            />
            <g transform="translate(0 0)" aria-hidden="true">
              {TICKS.map((tick, index) => (
                <line
                  key={index}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={
                    tick.major ? "rgba(244,243,240,0.24)" : "rgba(244,243,240,0.1)"
                  }
                  strokeWidth={tick.major ? 1.2 : 0.8}
                />
              ))}
            </g>
            <circle r="252" stroke="rgba(244,243,240,0.08)" strokeWidth="1" />
            <circle r="266" stroke="rgba(244,243,240,0.04)" strokeWidth="1" />
            <line x1="-274" y1="0" x2="274" y2="0" stroke="rgba(244,243,240,0.04)" />
            <line x1="0" y1="-274" x2="0" y2="274" stroke="rgba(244,243,240,0.04)" />

            {/* Dipole field lobes */}
            <g transform="rotate(-28)" aria-hidden="true">
              <ellipse rx="56" ry="150" stroke="rgba(158,223,197,0.16)" strokeWidth="1" />
              <ellipse rx="94" ry="206" stroke="rgba(158,223,197,0.09)" strokeWidth="1" />
            </g>

            {/* Orbiting rings — opposite rotations */}
            <g transform="translate(0 0)">
              <motion.g {...spin(84)}>
                <g transform="rotate(-28)">
                  <ellipse
                    rx="224"
                    ry="62"
                    stroke="rgba(158,223,197,0.34)"
                    strokeWidth="1"
                  />
                  <circle cx="224" cy="0" r="4" fill="#9edfc5" />
                  <circle cx="224" cy="0" r="9" stroke="rgba(158,223,197,0.4)" />
                </g>
              </motion.g>
              <motion.g {...spin(60, -1)}>
                <g transform="rotate(36)">
                  <ellipse
                    rx="176"
                    ry="46"
                    stroke="rgba(158,223,197,0.22)"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />
                  <circle cx="-176" cy="0" r="3" fill="#f4f3f0" opacity="0.8" />
                </g>
              </motion.g>
            </g>

            {/* Misaligned beams */}
            <g transform="rotate(-28)">
              <motion.g {...pulse(5.2)}>
                <path
                  d="M -26 -18 L -74 -252 Q 0 -276 74 -252 L 26 -18 Z"
                  fill="url(#pulsar-beam-top)"
                />
                <path
                  d="M -26 18 L -74 252 Q 0 276 74 252 L 26 18 Z"
                  fill="url(#pulsar-beam-bottom)"
                />
              </motion.g>
              <line x1="0" y1="-30" x2="0" y2="-244" stroke="rgba(244,243,240,0.35)" strokeWidth="1" />
              <line x1="0" y1="30" x2="0" y2="244" stroke="rgba(244,243,240,0.35)" strokeWidth="1" />
            </g>

            {/* Core */}
            <circle r="158" fill="url(#pulsar-halo)" />
            <motion.circle
              r="52"
              fill="#9edfc5"
              opacity="0.12"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              {...(reduce
                ? {}
                : {
                    animate: { scale: [1, 1.14, 1] },
                    transition: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut" as const,
                    },
                  })}
            />
            <circle r="40" stroke="rgba(158,223,197,0.24)" strokeWidth="1" />
            <circle r="28" stroke="rgba(244,243,240,0.5)" strokeWidth="1" />
            <circle r="18" fill="url(#pulsar-core)" />
            <circle r="18" stroke="rgba(244,243,240,0.65)" strokeWidth="0.8" />

            {/* Motes */}
            <g aria-hidden="true">
              {MOTES.map((mote, index) => (
                <motion.circle
                  key={index}
                  cx={mote.x}
                  cy={mote.y}
                  r={mote.r}
                  fill={index % 2 === 0 ? "#9edfc5" : "#f4f3f0"}
                  initial={{ opacity: 0.3 }}
                  {...(reduce
                    ? {}
                    : {
                        animate: { opacity: [0.25, 0.85, 0.25] },
                        transition: {
                          duration: mote.duration,
                          delay: mote.delay,
                          repeat: Infinity,
                          ease: "easeInOut" as const,
                        },
                      })}
                />
              ))}
            </g>
          </svg>
        </motion.div>
      </div>

      <figcaption className="hero-figcaption">
        <span>Fig. 01</span>
        <span>Rotating dipole · 28° misalignment</span>
      </figcaption>
    </figure>
  );
}
