"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";

import type { InstrumentInteraction } from "@/components/three/instrument-scene";
import { useCanRender3D } from "@/hooks/use-can-render-3d";

const InstrumentScene = dynamic(
  () => import("@/components/three/instrument-scene").then((mod) => mod.InstrumentScene),
  { ssr: false, loading: () => null },
);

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

/** Calm 2D precision gyroscope fallback rendered immediately before WebGL/poster. */
function PrecisionMark() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 size-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="steel-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7fa7db" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#7fa7db" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#7fa7db" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sphere-grad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#2a3548" />
          <stop offset="55%" stopColor="#0f141d" />
          <stop offset="100%" stopColor="#040508" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="170" fill="url(#steel-glow)" />
      <ellipse
        cx="200"
        cy="200"
        rx="148"
        ry="58"
        fill="none"
        stroke="rgba(237,234,228,0.22)"
        strokeWidth="1.2"
        transform="rotate(-22 200 200)"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="120"
        ry="46"
        fill="none"
        stroke="rgba(127,167,219,0.34)"
        strokeWidth="1.2"
        transform="rotate(34 200 200)"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="92"
        ry="34"
        fill="none"
        stroke="rgba(237,234,228,0.16)"
        strokeWidth="1"
        transform="rotate(-62 200 200)"
      />
      <circle cx="200" cy="200" r="56" fill="url(#sphere-grad)" stroke="rgba(127,167,219,0.45)" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="56" ry="18" fill="none" stroke="rgba(127,167,219,0.28)" strokeWidth="0.9" />
      <circle cx="337" cy="144" r="3" fill="#7fa7db" />
      <circle cx="64" cy="255" r="2.5" fill="#edeae4" opacity="0.7" />
    </svg>
  );
}

export function InstrumentStage({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const interaction = useRef<InstrumentInteraction>({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    dragging: false,
    scroll: 0,
  });
  const lastPointer = useRef({ x: 0, y: 0 });

  const canRender = useCanRender3D(768);
  const inView = useInView(stageRef, { margin: "180px 0px 180px 0px" });
  const pageVisible = usePageVisible();
  const [sceneReady, setSceneReady] = useState(false);
  const [posterReady, setPosterReady] = useState(false);

  const handleReady = useCallback(() => setSceneReady(true), []);

  // Sync scroll progress from parent into the mutable interaction ref every frame
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      interaction.current.scroll = scrollRef.current ?? 0;
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [scrollRef]);

  useEffect(() => {
    const img = posterRef.current;
    if (img?.complete && img.naturalWidth > 0) setPosterReady(true);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canRender || !sceneReady || event.pointerType !== "mouse" || event.button !== 0) return;
    const controls = interaction.current;
    controls.dragging = true;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const controls = interaction.current;
    if (!controls.dragging || event.pointerType !== "mouse") return;
    const dx = event.clientX - lastPointer.current.x;
    const dy = event.clientY - lastPointer.current.y;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    controls.targetY += dx * 0.007;
    controls.targetX = Math.max(-0.58, Math.min(0.58, controls.targetX + dy * 0.0045));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const controls = interaction.current;
    if (!controls.dragging) return;
    controls.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const showLive = canRender && sceneReady;

  return (
    <div
      ref={stageRef}
      className="relative mx-auto aspect-square w-full max-w-[540px] touch-pan-y select-none lg:max-w-[580px]"
      data-cursor={showLive ? "DRAG" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      aria-label={showLive ? "Interactive 3D gyroscope instrument. Drag to rotate." : undefined}
      role={showLive ? "img" : undefined}
    >
      <PrecisionMark />

      {/* Captured poster from the live instrument scene (serves mobile, reduced-motion, no-WebGL). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        src="/images/instrument-poster.jpg"
        alt=""
        aria-hidden="true"
        draggable={false}
        onLoad={() => setPosterReady(true)}
        onError={() => setPosterReady(false)}
        className={`pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-700 ${
          posterReady && !showLive ? "opacity-100" : "opacity-0"
        } ${!canRender ? "animate-[float-y_8s_ease-in-out_infinite]" : ""}`}
      />

      {canRender && (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <InstrumentScene
            interaction={interaction}
            active={inView && pageVisible}
            onReady={handleReady}
          />
        </div>
      )}
    </div>
  );
}
