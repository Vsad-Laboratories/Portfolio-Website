"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import { RotateCw } from "lucide-react";

import { useCanRender3D } from "@/hooks/use-can-render-3d";

const VortexScene = dynamic(
  () => import("@/components/three/vortex-scene").then((mod) => mod.VortexScene),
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

/** Static 2D stand-in so the stage is never an empty frame, even before the poster loads. */
function OrbitMark() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 size-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="vortex-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5a24" stopOpacity="0.5" />
          <stop offset="42%" stopColor="#ff4d1c" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ff4d1c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="core-grad" cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#ffd3b4" />
          <stop offset="35%" stopColor="#ff6a33" />
          <stop offset="80%" stopColor="#5a1606" />
          <stop offset="100%" stopColor="#150502" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="168" fill="url(#vortex-glow)" />
      <ellipse
        cx="200"
        cy="200"
        rx="156"
        ry="60"
        fill="none"
        stroke="#4b4b51"
        strokeWidth="1.5"
        transform="rotate(-24 200 200)"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="126"
        ry="48"
        fill="none"
        stroke="#38383d"
        strokeWidth="2"
        transform="rotate(32 200 200)"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="96"
        ry="38"
        fill="none"
        stroke="#2e2e32"
        strokeWidth="2.5"
        transform="rotate(-64 200 200)"
      />
      <circle cx="324" cy="132" r="4" fill="#ff4d1c" />
      <circle cx="99" cy="244" r="3.5" fill="#ff4d1c" />
      <circle cx="232" cy="304" r="3" fill="#ff7a45" />
      <circle cx="200" cy="200" r="62" fill="url(#core-grad)" />
      <path
        d="M200 146 L230 188 L216 252 L200 264 L184 252 L170 188 Z"
        fill="none"
        stroke="#ff8a5c"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="200" cy="200" r="72" fill="none" stroke="#ff4d1c" strokeOpacity="0.24" />
    </svg>
  );
}

export function VortexStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const interaction = useRef<Interaction>({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    dragging: false,
  });
  const lastPointer = useRef({ x: 0, y: 0 });

  const canRender = useCanRender3D(768);
  const inView = useInView(stageRef, { margin: "120px 0px 120px 0px" });
  const pageVisible = usePageVisible();
  const [sceneReady, setSceneReady] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleReady = useCallback(() => setSceneReady(true), []);

  // The poster can finish loading before hydration attaches onLoad (cached or
  // fast connections); check synchronously on mount so it never stays hidden.
  useEffect(() => {
    const img = posterRef.current;
    if (img?.complete && img.naturalWidth > 0) setPosterReady(true);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canRender || !sceneReady || event.pointerType !== "mouse" || event.button !== 0) return;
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
    controls.targetY += dx * 0.0075;
    controls.targetX = Math.max(-0.62, Math.min(0.62, controls.targetX + dy * 0.005));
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

  const showLive = canRender && sceneReady;

  return (
    <div
      ref={stageRef}
      className="relative mx-auto aspect-square w-full max-w-[620px] touch-pan-y select-none lg:max-w-none"
      data-cursor={showLive ? "DRAG" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      aria-label={showLive ? "Interactive 3D Vortex Core. Drag to rotate." : undefined}
      role={showLive ? "img" : undefined}
    >
      <OrbitMark />

      {/* Poster frame captured from the real scene. Serves phones, reduced motion, and no-WebGL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        src="/images/vortex-poster.jpg"
        alt=""
        aria-hidden="true"
        draggable={false}
        onLoad={() => setPosterReady(true)}
        className={`pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-700 ${
          posterReady && !showLive ? "opacity-100" : "opacity-0"
        } ${!canRender ? "animate-[float-y_7s_ease-in-out_infinite]" : ""}`}
      />

      {canRender && (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <VortexScene
            interaction={interaction}
            active={inView && pageVisible}
            onReady={handleReady}
          />
        </div>
      )}

      {/* Frame ticks */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5">
        <span className="absolute top-0 left-0 size-3 border-t border-l border-white/25" />
        <span className="absolute top-0 right-0 size-3 border-t border-r border-white/25" />
        <span className="absolute bottom-0 left-0 size-3 border-b border-l border-white/25" />
        <span className="absolute right-0 bottom-0 size-3 border-r border-b border-white/25" />
      </div>

      {/* HUD */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-4 sm:inset-x-5 sm:top-5">
        <div>
          <p className="mono-label text-[var(--ink)]">VSAD-01 / Vortex Core</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7f7c75]">
            Gimbal array · 4 rings
          </p>
        </div>
        <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#a6a39c]">
          <span
            className="status-dot"
            data-tone={showLive ? "default" : "muted"}
            aria-hidden="true"
          />
          {showLive ? "Live WebGL" : "Static frame"}
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8e8b84]">
          {showLive ? (
            <span className="inline-flex items-center gap-2">
              <RotateCw
                className={`size-3 text-[var(--ember)] ${dragging ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              {dragging ? "Rotating assembly" : "Drag to rotate"}
            </span>
          ) : (
            "Vortex core · static frame"
          )}
        </p>
        <p className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-[#87847d] sm:block">
          VSAD / R&D / 2026
        </p>
      </div>
    </div>
  );
}
