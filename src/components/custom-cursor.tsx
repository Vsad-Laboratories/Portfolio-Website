"use client";

import { useEffect, useRef } from "react";

/**
 * Refined dot + lagging ring cursor with steel-blue interactive state and a
 * subtle click ripple. Writes straight to DOM transforms to stay off React's
 * render cycle. Never activates on touch, reduced motion, or text inputs.
 */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const pulse = pulseRef.current;
    if (!root || !dot || !ring || !label || !pulse) return;

    document.documentElement.classList.add("has-custom-cursor");
    root.dataset.state = "hidden";

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: target.x, y: target.y };
    let pressed = false;
    let visible = false;
    let raf = 0;

    const render = () => {
      ringPos.x += (target.x - ringPos.x) * 0.14;
      ringPos.y += (target.y - ringPos.y) * 0.14;

      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) scale(${pressed ? 0.82 : 1})`;
      raf = window.requestAnimationFrame(render);
    };

    const setState = (state: "hidden" | "default" | "link" | "label", text = "") => {
      if (root.dataset.state !== state) root.dataset.state = state;
      if (label.textContent !== text) label.textContent = text;
    };

    const resolveTarget = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return null;
      return el.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor], input, textarea, select, [contenteditable='true']",
      );
    };

    const updateForElement = (el: HTMLElement | null) => {
      if (!el) {
        setState("default");
        return;
      }
      if (
        el.matches("input, textarea, select, [contenteditable='true']") ||
        el.dataset.cursor === "native"
      ) {
        setState("hidden");
        return;
      }
      const labelText = el.dataset.cursor;
      if (labelText) {
        setState("label", labelText);
        return;
      }
      if (el.matches("a, button, [role='button']")) {
        setState("link");
        return;
      }
      setState("default");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        if (root.dataset.state === "hidden") setState("default");
      }
      updateForElement(resolveTarget(event.target));
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      updateForElement(resolveTarget(event.target));
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pressed = true;
      pulse.style.setProperty("--cx", `${event.clientX}px`);
      pulse.style.setProperty("--cy", `${event.clientY}px`);
      pulse.classList.remove("is-pulsing");
      void pulse.offsetWidth;
      pulse.classList.add("is-pulsing");
    };

    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
      setState("hidden");
    };

    const onEnter = () => {
      visible = true;
      setState("default");
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        document.documentElement.classList.remove("has-custom-cursor");
        window.cancelAnimationFrame(raf);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    reducedMotion.addEventListener("change", onMotionChange);

    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor-root" data-state="hidden" aria-hidden="true">
      <div ref={pulseRef} className="cursor-pulse" />
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
