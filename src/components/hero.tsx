"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowDown, ArrowUpRight, Zap } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { SiteButton } from "@/components/ui/button";
import { capabilities } from "@/content/capabilities";
import { mailtoHref } from "@/content/profile";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Deterministic outer-dial tick marks (72 marks, every 5°). */
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const major = i % 6 === 0;
  const inner = major ? 234 : 243;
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

const HERO_STATS = [
  {
    value: "01",
    label: "Builder",
    note: "Independent owner-operator",
  },
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Builds",
    note: "Across the lab archive",
  },
  {
    value: String(capabilities.length).padStart(2, "0"),
    label: "Domains",
    note: "Systems · AI · Security · Product",
  },
  {
    value: "E2E",
    label: "Ownership",
    note: "First sketch to shipped binary",
  },
];

const formatAngle = (value: number) =>
  `${value >= 0 ? "+" : "−"}${Math.abs(value).toString().padStart(3, "0")}°`;

export function Hero() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap hero-wrap">
        <div className="hero-grid">
          <div className="hero-content">
            <motion.p
              className="eyebrow hero-eyebrow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.05 }}
            >
              <span className="eyebrow-mark" aria-hidden="true" />
              <span>Independent R&amp;D lab</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="eyebrow-muted hero-eyebrow-extra">
                VSAD — Vortex Systems and Defenses
              </span>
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
                  built <em className="serif">right</em>
                  <span className="dot">.</span>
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
              <SiteButton href="#work" variant="primary" size="lg">
                Explore selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </SiteButton>

              <SiteButton
                href={mailtoHref("Hard problem for VsadLabs")}
                variant="secondary"
                size="lg"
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

        <motion.div
          className="hero-stats"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.78 }}
        >
          {HERO_STATS.map((stat, index) => (
            <div
              className="hero-stat"
              key={stat.label}
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-body">
                <span className="hero-stat-label">{stat.label}</span>
                <span className="hero-stat-note">{stat.note}</span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PulsarVisual({ reduce }: { reduce: boolean }) {
  const tiltXTarget = useMotionValue(0);
  const tiltYTarget = useMotionValue(0);
  const tiltX = useSpring(tiltXTarget, { stiffness: 90, damping: 18, mass: 0.6 });
  const tiltY = useSpring(tiltYTarget, { stiffness: 90, damping: 18, mass: 0.6 });
  const yawTarget = useMotionValue(0);
  const pitchTarget = useMotionValue(0);
  const yaw = useSpring(yawTarget, { stiffness: 130, damping: 20, mass: 0.7 });
  const pitch = useSpring(pitchTarget, { stiffness: 130, damping: 22, mass: 0.7 });

  const [readout, setReadout] = useState({ yaw: 0, pitch: 0 });
  const [dragging, setDragging] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [pulses, setPulses] = useState<number[]>([]);
  const pulseId = useRef(0);
  const press = useRef<{
    id: number;
    x: number;
    y: number;
    pointerType: string;
  } | null>(null);
  const drag = useRef<{
    pointerId: number;
    x: number;
    y: number;
    startYaw: number;
    startPitch: number;
    moved: number;
  } | null>(null);

  const emitPulse = () => {
    setPulseCount((count) => count + 1);
    if (reduce) return;
    const id = ++pulseId.current;
    setPulses((current) => [...current.slice(-3), id]);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    press.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      pointerType: event.pointerType,
    };
    if (reduce || event.pointerType === "touch") return;

    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startYaw: yawTarget.get(),
      startPitch: pitchTarget.get(),
      moved: 0,
    };
    setDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current && drag.current.pointerId === event.pointerId) {
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      drag.current.moved = Math.max(drag.current.moved, Math.hypot(dx, dy));
      const nextYaw = drag.current.startYaw + dx * 0.42;
      const nextPitch = Math.max(
        -38,
        Math.min(38, drag.current.startPitch - dy * 0.32),
      );
      yawTarget.set(nextYaw);
      pitchTarget.set(nextPitch);
      setReadout({ yaw: Math.round(nextYaw), pitch: Math.round(nextPitch) });
      return;
    }

    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltYTarget.set(px * 9);
    tiltXTarget.set(py * -7);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pressed = press.current;
    press.current = null;

    if (drag.current && drag.current.pointerId === event.pointerId) {
      const moved = drag.current.moved;
      drag.current = null;
      setDragging(false);
      if (moved < 5) emitPulse();
      return;
    }

    if (
      pressed &&
      pressed.id === event.pointerId &&
      pressed.pointerType === "touch"
    ) {
      const distance = Math.hypot(
        event.clientX - pressed.x,
        event.clientY - pressed.y,
      );
      if (distance < 8) emitPulse();
    }
  };

  const handlePointerCancel = () => {
    press.current = null;
    drag.current = null;
    setDragging(false);
  };

  const handlePointerLeave = () => {
    if (drag.current) return;
    tiltXTarget.set(0);
    tiltYTarget.set(0);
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
          animate: { opacity: [0.42, 1, 0.42] },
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

        <AnimatePresence>
          {pulses.map((id) => (
            <motion.span
              key={id}
              className="hero-pulse-ring"
              aria-hidden="true"
              initial={{ scale: 0.32, opacity: 0.8 }}
              animate={{ scale: 1.62, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              onAnimationComplete={() =>
                setPulses((current) => current.filter((item) => item !== id))
              }
            />
          ))}
        </AnimatePresence>

        <div className="hero-hud" aria-hidden="true">
          <div className="hero-hud-corner hero-hud-tl">
            <span className="hud-key">Fig. 01 / Live model</span>
            <span className="hud-val">Pulsar · misaligned dipole</span>
          </div>
          <div className="hero-hud-corner hero-hud-tr">
            <span className="hud-readout">
              <span className="hud-key">Yaw</span> {formatAngle(readout.yaw)}
            </span>
            <span className="hud-readout">
              <span className="hud-key">Pitch</span> {formatAngle(readout.pitch)}
            </span>
          </div>
          <div className="hero-hud-corner hero-hud-bl">
            <span className="hud-key">Dipole misalignment</span>
            <span className="hud-val">28°</span>
          </div>
          <div className="hero-hud-corner hero-hud-br">
            <span className="hud-key">Pulses emitted</span>
            <span className="hud-val">{String(pulseCount).padStart(3, "0")}</span>
          </div>
        </div>

        <motion.div
          className={cn("hero-tilt", dragging && "is-dragging")}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerLeave}
          style={
            reduce
              ? undefined
              : {
                  rotateX: pitch,
                  rotateY: yaw,
                  transformPerspective: 1200,
                }
          }
        >
          <motion.div
            className="hero-tilt-inner"
            style={
              reduce
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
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
                  <stop offset="0%" stopColor="#9edfc5" stopOpacity="0.34" />
                  <stop offset="46%" stopColor="#9edfc5" stopOpacity="0.085" />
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
                  <stop offset="0%" stopColor="#bcebd9" stopOpacity="0.72" />
                  <stop offset="42%" stopColor="#9edfc5" stopOpacity="0.22" />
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
                  <stop offset="0%" stopColor="#bcebd9" stopOpacity="0.72" />
                  <stop offset="42%" stopColor="#9edfc5" stopOpacity="0.22" />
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
                    stroke="rgba(244,243,240,0.055)"
                    strokeWidth="0.75"
                  />
                </pattern>
                <radialGradient id="pulsar-grid-fade" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="62%" stopColor="#ffffff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
                <mask id="pulsar-grid-mask">
                  <rect
                    x="-280"
                    y="-280"
                    width="560"
                    height="560"
                    fill="url(#pulsar-grid-fade)"
                  />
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
              <g aria-hidden="true">
                {TICKS.map((tick, index) => (
                  <line
                    key={index}
                    x1={tick.x1}
                    y1={tick.y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    stroke={
                      tick.major
                        ? "rgba(244,243,240,0.28)"
                        : "rgba(244,243,240,0.11)"
                    }
                    strokeWidth={tick.major ? 1.25 : 0.8}
                  />
                ))}
              </g>
              <circle r="252" stroke="rgba(244,243,240,0.09)" strokeWidth="1" />
              <line x1="-274" y1="0" x2="274" y2="0" stroke="rgba(244,243,240,0.045)" />
              <line x1="0" y1="-274" x2="0" y2="274" stroke="rgba(244,243,240,0.045)" />
              <g className="pulsar-label" aria-hidden="true">
                <text x="0" y="-262" textAnchor="middle">
                  000
                </text>
                <text x="263" y="3" textAnchor="start">
                  090
                </text>
                <text x="0" y="270" textAnchor="middle">
                  180
                </text>
                <text x="-263" y="3" textAnchor="end">
                  270
                </text>
              </g>

              {/* Dipole field lobes */}
              <g transform="rotate(-28)" aria-hidden="true">
                <ellipse
                  rx="58"
                  ry="152"
                  stroke="rgba(158,223,197,0.18)"
                  strokeWidth="1"
                />
                <ellipse
                  rx="96"
                  ry="208"
                  stroke="rgba(158,223,197,0.1)"
                  strokeWidth="1"
                />
                <ellipse
                  rx="134"
                  ry="238"
                  stroke="rgba(158,223,197,0.055)"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                />
              </g>

              {/* Rotating instrument arc */}
              <motion.g {...spin(130, -1)} aria-hidden="true">
                <circle
                  r="215"
                  stroke="rgba(158,223,197,0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="1.5 10"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Orbiting rings — opposite rotations */}
              <g transform="translate(0 0)" aria-hidden="true">
                <motion.g {...spin(84)}>
                  <g transform="rotate(-28)">
                    <ellipse
                      rx="224"
                      ry="62"
                      stroke="rgba(158,223,197,0.36)"
                      strokeWidth="1"
                    />
                    <circle cx="224" cy="0" r="11" stroke="rgba(158,223,197,0.32)" />
                    <circle cx="224" cy="0" r="4" fill="#9edfc5" />
                  </g>
                </motion.g>
                <motion.g {...spin(60, -1)}>
                  <g transform="rotate(36)">
                    <ellipse
                      rx="176"
                      ry="46"
                      stroke="rgba(158,223,197,0.24)"
                      strokeWidth="1"
                      strokeDasharray="3 7"
                    />
                    <circle cx="-176" cy="0" r="7" stroke="rgba(244,243,240,0.26)" />
                    <circle cx="-176" cy="0" r="3" fill="#f4f3f0" opacity="0.85" />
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
                  <path
                    d="M -10 -24 L -28 -246 Q 0 -260 28 -246 L 10 -24 Z"
                    fill="rgba(244,243,240,0.16)"
                  />
                  <path
                    d="M -10 24 L -28 246 Q 0 260 28 246 L 10 24 Z"
                    fill="rgba(244,243,240,0.16)"
                  />
                </motion.g>
                <line
                  x1="0"
                  y1="-30"
                  x2="0"
                  y2="-244"
                  stroke="rgba(244,243,240,0.38)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="30"
                  x2="0"
                  y2="244"
                  stroke="rgba(244,243,240,0.38)"
                  strokeWidth="1"
                />
              </g>

              {/* Core */}
              <circle r="158" fill="url(#pulsar-halo)" />
              <g stroke="rgba(244,243,240,0.2)" strokeWidth="0.9" aria-hidden="true">
                <line x1="-88" y1="0" x2="-46" y2="0" />
                <line x1="46" y1="0" x2="88" y2="0" />
                <line x1="0" y1="-88" x2="0" y2="-46" />
                <line x1="0" y1="46" x2="0" y2="88" />
              </g>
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
              <circle r="40" stroke="rgba(158,223,197,0.26)" strokeWidth="1" />
              <circle
                r="28"
                stroke="rgba(244,243,240,0.5)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle r="18" fill="url(#pulsar-core)" />
              <circle r="18" stroke="rgba(244,243,240,0.68)" strokeWidth="0.8" />
              <circle cx="-5" cy="-6" r="4" fill="rgba(255,255,255,0.55)" />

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
        </motion.div>
      </div>

      <figcaption className="hero-figcaption">
        <span>Fig. 01 — Rotating dipole · 28° misalignment</span>
        <button
          type="button"
          className="hero-pulse-btn"
          onClick={emitPulse}
          aria-label="Emit a pulse from the pulsar"
        >
          <Zap className="size-3" aria-hidden="true" />
          Pulse
        </button>
      </figcaption>
    </figure>
  );
}
