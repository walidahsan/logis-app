"use client";

import { useEffect, useRef } from "react";

const TEXT_FIELDS = "input, textarea, select";
const CLICKABLE = "a, button, summary, [role='button']";

/**
 * A dot that sits exactly on the pointer, with a ring that catches up behind it.
 * Mouse only: touch screens never see it, and text fields keep the normal caret.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let visible = false;
    let frame = 0;

    const place = (el: HTMLElement, { x, y }: { x: number; y: number }) => {
      el.style.translate = `${x}px ${y}px`;
    };

    const follow = () => {
      const speed = still.matches ? 1 : 0.2;
      trail.x += (mouse.x - trail.x) * speed;
      trail.y += (mouse.y - trail.y) * speed;
      const arrived = Math.hypot(mouse.x - trail.x, mouse.y - trail.y) < 0.1;
      place(ring, trail);
      frame = arrived ? 0 : requestAnimationFrame(follow);
    };

    const readTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      root.dataset.cursor = el?.closest(TEXT_FIELDS) ? "text" : el?.closest(CLICKABLE) ? "link" : "default";
      root.toggleAttribute("data-cursor-dark", el?.closest("[data-surface]")?.getAttribute("data-surface") === "light");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!visible) {
        visible = true;
        Object.assign(trail, mouse);
      }
      readTarget(event.target);
      place(dot, mouse);
      if (!frame) frame = requestAnimationFrame(follow);
    };
    // Scrolling changes what is under a mouse that is standing still.
    const onScroll = () => {
      if (visible) readTarget(document.elementFromPoint(mouse.x, mouse.y));
    };
    const onLeave = () => {
      visible = false;
      delete root.dataset.cursor;
    };
    const onDown = () => root.setAttribute("data-cursor-down", "");
    const onUp = () => root.removeAttribute("data-cursor-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      root.removeEventListener("mouseleave", onLeave);
      onLeave();
      onUp();
      root.removeAttribute("data-cursor-dark");
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className="cursor-layer">
        <div className="cursor-ring" />
      </div>
      <div ref={dotRef} className="cursor-layer">
        <div className="cursor-dot" />
      </div>
    </div>
  );
}
