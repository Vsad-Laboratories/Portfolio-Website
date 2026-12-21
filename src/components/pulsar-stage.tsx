"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";

import type { PulsarInteraction } from "@/components/three/pulsar-scene";
import { useCanRender3D } from "@/hooks/use-can-render-3d";

const PulsarScene = dynamic(
  () => import("@/components/three/pulsar-scene").then((mod) => mod.PulsarScene),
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

/** Static vector pulsar shown instantly before the captured poster or WebGL loads. */
function PulsarMark() {
  return (
    <svg viewBox="0 0 600 600" className="size-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="pulsar-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9edfc5" stopOpacity="0.26" />
          <stop offset="45%" stopColor="#9edfc5" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pulsar-core" cx="42%" cy="38%" r="64%">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="52%" stopColor="#d4f1e5" />
          <stop offset="100%" stopColor="#6fb79b" />
        </radialGradient>
        <linearGradient id="pulsar-beam-up" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#c6f1e1" stopOpacity="0.78" />
          <stop offset="30%" stopColor="#9edfc5" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pulsar-beam-down" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c6f1e1" stopOpacity="0.78" />
          <stop offset="30%" stopColor="#9edfc5" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#9edfc5" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="230" fill="url(#pulsar-halo)" />

      <g transform="rotate(-24 300 300)">
        <polygon points="300,292 272,34 328,34" fill="url(#pulsar-beam-up)" />
        <polygon points="300,292 286,60 314,60" fill="url(#pulsar-beam-up)" opacity="0.8" />
        <polygon points="300,308 272,566 328,566" fill="url(#pulsar-beam-down)" />
        <polygon points="300,308 286,540 314,540" fill="url(#pulsar-beam-down)" opacity="0.8" />
      </g>

      <ellipse
        cx="300"
        cy="300"
        rx="182"
        ry="66"
        fill="none"
        stroke="rgba(158,223,197,0.3)"
        strokeWidth="1.2"
        transform="rotate(-28 300 300)"
      />
      <ellipse
        cx="300"
        cy="300"
        rx="132"
        ry="46"
        fill="none"
        stroke="rgba(243,241,234,0.2)"
        strokeWidth="1.1"
        transform="rotate(36 300 300)"
      />
      <ellipse
        cx="300"
        cy="300"
        rx="88"
        ry="30"
        fill="none"
        stroke="rgba(158,223,197,0.24)"
        strokeWidth="1"
        transform="rotate(-64 300 300)"
      />

      <circle cx="300" cy="300" r="34" fill="url(#pulsar-core)" />
      <circle cx="300" cy="300" r="34" fill="none" stroke="rgba(243,241,234,0.5)" strokeWidth="1" />
      <circle cx="291" cy="290" r="10" fill="rgba(255,253,246,0.35)" />
    </svg>
  );
}

export function PulsarStage({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const interaction = useRef<PulsarInteraction>({
    targetYaw: 0,
    targetPitch: -0.04,
    yaw: 0,
    pitch: -0.04,
    pointerX: 0,
    pointerY: 0,
    dragging: false,
    scroll: 0,
    pulseAt: 0,
  });
  const lastPointer = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);
  const draggingRef = useRef(false);

  const canRender = useCanRender3D(768);
  const inView = useInView(stageRef, { margin: "180px 0px 180px 0px" });
  const pageVisible = usePageVisible();
  const [sceneReady, setSceneReady] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleReady = useCallback(() => setSceneReady(true), []);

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

  const triggerPulse = useCallback(() => {
    interaction.current.pulseAt = performance.now();
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canRender || !sceneReady || event.pointerType !== "mouse" || event.button !== 0) return;
    draggingRef.current = true;
    movedRef.current = false;
    setDragging(true);
    lastPointer.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const controls = interaction.current;

    if (!draggingRef.current) {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        controls.pointerX = Math.max(
          -1,
          Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1),
        );
        controls.pointerY = Math.max(
          -1,
          Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1),
        );
      }
      return;
    }

    const dx = event.clientX - lastPointer.current.x;
    const dy = event.clientY - lastPointer.current.y;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    if (Math.abs(dx) + Math.abs(dy) > 2) movedRef.current = true;
    controls.targetYaw += dx * 0.0065;
    controls.targetPitch = Math.max(-0.62, Math.min(0.66, controls.targetPitch + dy * 0.0045));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>, allowPulse: boolean) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (allowPulse && !movedRef.current) triggerPulse();
  };

  const onPointerLeave = () => {
    interaction.current.pointerX = 0;
    interaction.current.pointerY = 0;
  };

  const showLive = canRender && sceneReady;
  const showPoster = posterReady && !showLive;

  return (
    <div
      ref={stageRef}
      className="pulsar-stage"
      data-live={showLive ? "true" : "false"}
      data-dragging={dragging ? "true" : "false"}
      data-cursor={showLive ? "DRAG" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => endDrag(event, true)}
      onPointerCancel={(event) => endDrag(event, false)}
      onLostPointerCapture={(event) => endDrag(event, false)}
      onPointerLeave={onPointerLeave}
      role={showLive ? "img" : undefined}
      aria-label={
        showLive
          ? "Interactive pulsar with misaligned magnetic beams. Drag to rotate; click to send a pulse."
          : undefined
      }
    >
      <div
        className="pulsar-fallback"
        style={{ opacity: showLive || posterReady ? 0 : 1 }}
        aria-hidden="true"
      >
        <PulsarMark />
      </div>

      {/* Captured poster of the live scene — served to mobile, reduced-motion, and no-WebGL visitors. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        src="/images/pulsar-poster.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        onLoad={() => setPosterReady(true)}
        onError={() => setPosterReady(false)}
        className="pulsar-poster"
        style={{ opacity: showPoster ? 1 : 0 }}
      />

      {canRender && (
        <div className="pulsar-canvas" style={{ opacity: showLive ? 1 : 0 }}>
          <PulsarScene
            interaction={interaction}
            active={inView && pageVisible}
            onReady={handleReady}
          />
        </div>
      )}
    </div>
  );
}
