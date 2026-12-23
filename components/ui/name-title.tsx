"use client";

import { Fragment, useEffect, useRef } from "react";
import { useEffectsPaused } from "@/components/effects/use-effects-paused";

// Distancia, en px, hasta la que el cursor afecta una letra.
const RADIUS = 160;

/** El nombre letra por letra: la que está cerca del cursor se adelgaza y se ensancha. */
export function NameTitle({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const paused = useEffectsPaused();

  useEffect(() => {
    if (paused || !window.matchMedia("(pointer: fine)").matches) return;
    const letters = [...ref.current!.querySelectorAll<HTMLElement>("[data-letter]")];
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      for (const letter of letters) {
        const box = letter.getBoundingClientRect();
        const near = Math.max(0, 1 - Math.hypot(x - box.x - box.width / 2, y - box.y - box.height / 2) / RADIUS);
        letter.style.fontVariationSettings = near ? `"wdth" ${Math.round(100 + 10 * near)}` : "";
        letter.style.fontWeight = near ? `${Math.round(750 - 450 * near)}` : "";
      }
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      frame ||= requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      for (const letter of letters) letter.style.fontVariationSettings = letter.style.fontWeight = "";
    };
  }, [paused]);

  return (
    <h1 ref={ref} aria-label={text} className={className}>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...word].map((character, position) => (
              <span key={position} data-letter className="name-letter">
                {character}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
