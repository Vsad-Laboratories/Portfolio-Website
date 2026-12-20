"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";

import { sectors } from "@/content/sectors";
import { useCanRender3D } from "@/hooks/use-can-render-3d";
import { cn } from "@/lib/utils";

const FieldScene = dynamic(
  () => import("@/components/three/field-scene").then((mod) => mod.FieldScene),
  { ssr: false, loading: () => null },
);

type Interaction = {
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  dragging: boolean;
};

function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

function OrbitDiagram({ highlight }: { highlight: number }) {
  const cx = 240;
  const cy = 186;

  const nodes = useMemo(
    () =>
      sectors.map((sector) => {
        const theta = (sector.angle / 180) * Math.PI;
        const factor = 0.86 + (sector.radius - 0.8) * 1.0;
        return {
          x: cx + Math.cos(theta) * 168 * factor,
          y: cy + Math.sin(theta) * 102 * factor + sector.depth * 16,
        };
      }),
    [],
  );

  return (
    <svg
      viewBox="0 0 480 380"
      className="absolute inset-0 size-full"
      role="img"
      aria-label={`Orbital map of VSAD divisions. Highlighted: ${sectors[highlight].name}.`}
    >
      <defs>
        <radialGradient id="field-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5a24" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#ff4d1c" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ff4d1c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="field-core" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#ffe1cd" />
          <stop offset="40%" stopColor="#ff6a33" />
          <stop offset="100%" stopColor="#3a0d03" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r="172" fill="url(#field-glow)" />

      <g fill="none" stroke="#3f3f45" strokeWidth="1">
        <ellipse cx={cx} cy={cy} rx="188" ry="108" transform={`rotate(-10 ${cx} ${cy})`} opacity="0.7" />
        <ellipse cx={cx} cy={cy} rx="148" ry="82" transform={`rotate(26 ${cx} ${cy})`} opacity="0.5" />
        <ellipse cx={cx} cy={cy} rx="102" ry="58" transform={`rotate(-46 ${cx} ${cy})`} opacity="0.38" />
      </g>

      {nodes.map((node, index) => {
        const active = index === highlight;
        const sector = sectors[index];
        const anchor = node.x < cx - 8 ? "end" : node.x > cx + 8 ? "start" : "middle";
        const dx = node.x < cx - 8 ? -10 : node.x > cx + 8 ? 10 : 0;
        const dy = node.y < cy ? -12 : 20;
        return (
          <g key={sector.id}>
            <line
              x1={cx}
              y1={cy}
              x2={node.x}
              y2={node.y}
              stroke={active ? "#ff5a24" : "#5a5853"}
              strokeOpacity={active ? 0.95 : 0.3}
              strokeWidth={active ? 1.4 : 1}
            />
            {active && (
              <circle cx={node.x} cy={node.y} r="16" fill="#ff4d1c" opacity="0.16" />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={active ? 6.5 : 4.5}
              fill={active ? "#ffb18a" : "#8b8881"}
              stroke={active ? "#ff4d1c" : "#1c1c1e"}
              strokeWidth="2"
            />
            <text
              x={node.x + dx}
              y={node.y + dy}
              textAnchor={anchor}
              fill={active ? "#ff7a45" : "#8f8c85"}
              fontSize="9"
              fontFamily="var(--font-geist-mono), monospace"
              letterSpacing="1.4"
            >
              {sector.short}
            </text>
          </g>
        );
      })}

      <circle cx={cx} cy={cy} r="33" fill="url(#field-core)" />
      <polygon
        points={`${cx},${cy - 26} ${cx + 17},${cy - 4} ${cx + 9},${cy + 25} ${cx},${cy + 32} ${cx - 9},${cy + 25} ${cx - 17},${cy - 4}`}
        fill="none"
        stroke="#ffd0b3"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      <circle cx={cx} cy={cy} r="42" fill="none" stroke="#ff5a24" strokeOpacity="0.28" />
    </svg>
  );
}

export function SectorField() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const highlight = hoverIndex ?? activeIndex;
  const active = sectors[activeIndex];

  const stageRef = useRef<HTMLDivElement>(null);
  const interaction = useRef<Interaction>({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    dragging: false,
  });
  const lastPointer = useRef({ x: 0, y: 0 });

  const canRender = useCanRender3D(1024);
  const inView = useInView(stageRef, { margin: "100px 0px 100px 0px" });
  const pageVisible = usePageVisible();
  const [sceneReady, setSceneReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const handleReady = useCallback(() => setSceneReady(true), []);

  const showLive = canRender && sceneReady;

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!showLive || event.pointerType !== "mouse" || event.button !== 0) return;
    const controls = interaction.current;
    controls.dragging = true;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const controls = interaction.current;
    if (!controls.dragging || event.pointerType !== "mouse") return;
    const dx = event.clientX - lastPointer.current.x;
    const dy = event.clientY - lastPointer.current.y;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    controls.targetY += dx * 0.007;
    controls.targetX = Math.max(-0.5, Math.min(0.5, controls.targetX + dy * 0.0045));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const controls = interaction.current;
    if (!controls.dragging) return;
    controls.dragging = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="panel corner-ticks mt-12 overflow-hidden rounded-xl lg:mt-16">
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* Left: controls + selected detail */}
        <div className="order-2 flex flex-col p-5 sm:p-8 lg:order-1 lg:border-r lg:border-[var(--line)] lg:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="mono-label text-[var(--ember)]">Division Field / Interactive</span>
            <span className="mono-label hidden text-[#8f8c85] sm:inline">15 divisions</span>
          </div>

          <h3 className="h3 mt-5 max-w-[24ch]">
            Eight named fields. One connected lab.
          </h3>
          <p className="body-copy mt-4 max-w-[46ch] text-[15px]">
            Select a field to inspect the work underneath it. The map responds on hover, click, and
            keyboard focus.
          </p>

          <div
            className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--line)]"
            role="group"
            aria-label="VSAD divisions"
          >
            {sectors.map((sector, index) => {
              const isActive = index === activeIndex;
              const isHighlighted = index === highlight;
              return (
                <button
                  key={sector.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onFocus={() => setHoverIndex(index)}
                  onBlur={() => setHoverIndex(null)}
                  className={cn(
                    "group relative flex min-h-[54px] items-center gap-2.5 bg-[#070707] px-3 text-left text-[12px] transition-colors duration-300 sm:px-4 sm:text-[13px]",
                    isActive
                      ? "bg-[#120b08] text-white"
                      : "text-[#a19e97] hover:bg-[#0e0e0e] hover:text-white",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[9px] tracking-[0.08em]",
                      isActive
                        ? "text-[var(--ember)]"
                        : isHighlighted
                          ? "text-[#c9c6bf]"
                          : "text-[#85827b]",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{sector.name}</span>
                  <span
                    className={cn(
                      "ml-auto size-1.5 shrink-0 rounded-full transition-colors",
                      isActive ? "bg-[var(--ember)]" : "bg-transparent",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-7 border-t border-[var(--line)] pt-6" aria-live="polite">
            <div key={active.id} className="animate-in fade-in-0 slide-in-from-bottom-1 duration-300">
              <div className="flex items-center justify-between gap-3">
                <span className="mono-label text-[#8f8c85]">
                  Field {String(activeIndex + 1).padStart(2, "0")} / 08
                </span>
                <span className="status-dot" aria-hidden="true" />
              </div>
              <h4 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {active.name}
              </h4>
              <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-[var(--muted-ink)]">
                {active.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: stage */}
        <div
          ref={stageRef}
          className="relative order-1 aspect-[5/4] w-full touch-pan-y select-none overflow-hidden bg-black sm:aspect-[16/11] lg:order-2 lg:aspect-auto lg:min-h-[620px]"
          data-cursor={showLive ? "DRAG" : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              showLive ? "opacity-0" : "opacity-100",
            )}
          >
            <OrbitDiagram highlight={highlight} />
          </div>

          {canRender && (
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                sceneReady ? "opacity-100" : "opacity-0",
              )}
            >
              <FieldScene
                highlight={highlight}
                interaction={interaction}
                active={inView && pageVisible}
                onReady={handleReady}
              />
            </div>
          )}

          <div className="pointer-events-none absolute inset-4 sm:inset-5">
            <span className="absolute top-0 left-0 size-3 border-t border-l border-white/25" />
            <span className="absolute top-0 right-0 size-3 border-t border-r border-white/25" />
            <span className="absolute bottom-0 left-0 size-3 border-b border-l border-white/25" />
            <span className="absolute right-0 bottom-0 size-3 border-r border-b border-white/25" />
          </div>

          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
            <div>
              <p className="mono-label text-[var(--ink)]">VSAD / Division Field</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7f7c75]">
                Orbital systems map
              </p>
            </div>
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#a6a39c]">
              <span
                className="status-dot"
                data-tone={showLive ? "default" : "muted"}
                aria-hidden="true"
              />
              {showLive ? "Live WebGL" : "2D map"}
            </p>
          </div>

          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8e8b84]">
              {showLive
                ? dragging
                  ? "Orbiting assembly"
                  : "Drag to orbit"
                : `Selected / ${active.short}`}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#87847d]">
              {String(activeIndex + 1).padStart(2, "0")} / 08
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
