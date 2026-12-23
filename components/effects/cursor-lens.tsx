"use client";

import { useEffect, useRef, useState } from "react";
import { useEffectsPaused } from "@/components/effects/use-effects-paused";
import { useMediaQuery } from "@/components/effects/use-media-query";

const MAGNETIC = "a[href], button, [data-magnetic]";
const SIZE = 28;

/** Lente para mouse y onda para táctil; con los efectos pausados no hay ninguna. */
export function CursorLens() {
  const fine = useMediaQuery("(pointer: fine)");
  const paused = useEffectsPaused();
  if (paused) return null;
  return fine ? <Lens /> : <Ripples />;
}

function Lens() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = ref.current!;
    const pointer = { x: 0, y: 0 };
    const box = { x: 0, y: 0, w: SIZE, h: SIZE };
    let target: HTMLElement | null = null;
    let frame = 0;
    let seen = false;

    const render = () => {
      frame = 0;
      const goal = { x: pointer.x, y: pointer.y, w: SIZE, h: SIZE };
      if (target?.isConnected) {
        const rect = target.getBoundingClientRect();
        Object.assign(goal, {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          w: rect.width + 8,
          h: rect.height + 8,
        });
        // Los controles pequeños se acercan un poco al cursor, como un imán.
        if (rect.width < 260 && rect.height < 90) {
          const pull = (distance: number) => Math.max(-6, Math.min(6, distance * 0.18));
          target.style.translate = `${pull(pointer.x - goal.x)}px ${pull(pointer.y - goal.y)}px`;
        }
      }
      let pending = 0;
      for (const key of ["x", "y", "w", "h"] as const) {
        const delta = goal[key] - box[key];
        box[key] += delta * 0.3;
        pending = Math.max(pending, Math.abs(delta));
      }
      lens.style.translate = `${box.x - box.w / 2}px ${box.y - box.h / 2}px`;
      lens.style.width = `${box.w}px`;
      lens.style.height = `${box.h}px`;
      if (pending > 0.4) schedule();
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(render);
    };

    const attach = (element: HTMLElement | null) => {
      if (element === target) return;
      if (target) target.style.translate = "";
      target = element;
      lens.dataset.state = element ? "magnet" : "free";
      const radius = element ? getComputedStyle(element).borderRadius : "";
      lens.style.borderRadius = !element ? "" : radius === "0px" ? "0.5rem" : radius;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const element = event.target as Element;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!seen) {
        seen = true;
        Object.assign(box, pointer);
      }
      attach(element.closest<HTMLElement>(MAGNETIC));
      // El brillo del vidrio sigue al cursor.
      const glass = element.closest<HTMLElement>(".glass");
      if (glass) {
        const rect = glass.getBoundingClientRect();
        glass.style.setProperty("--gx", `${Math.round(((event.clientX - rect.left) / rect.width) * 100)}%`);
        glass.style.setProperty("--gy", `${Math.round(((event.clientY - rect.top) / rect.height) * 100)}%`);
      }
      lens.dataset.visible = "true";
      schedule();
    };
    const press = () => {
      lens.dataset.pressed = "true";
    };
    const lift = () => {
      lens.dataset.pressed = "false";
    };
    const leave = () => {
      attach(null);
      lens.dataset.visible = "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", lift, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      attach(null);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" data-testid="cursor-lens" className="cursor-lens" />;
}

type Ripple = { id: number; x: number; y: number };

function Ripples() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    let id = 0;

    const down = (event: PointerEvent) => {
      start = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
    };
    // Solo un toque sin arrastre deja onda; al deslizar para desplazarse llega pointercancel.
    const up = (event: PointerEvent) => {
      if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 12) {
        const ripple = { id: ++id, x: event.clientX, y: event.clientY };
        setRipples((list) => [...list.slice(-3), ripple]);
      }
      start = null;
    };
    const cancel = () => {
      start = null;
    };

    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", cancel, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, []);

  return ripples.map((ripple) => (
    <span
      key={ripple.id}
      aria-hidden="true"
      data-testid="ripple"
      className="ripple"
      style={{ left: ripple.x, top: ripple.y }}
      onAnimationEnd={() => setRipples((list) => list.filter((item) => item.id !== ripple.id))}
    />
  ));
}
