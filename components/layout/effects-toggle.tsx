"use client";

import { Pause, Play } from "lucide-react";
import { useEffectsPaused } from "@/components/effects/use-effects-paused";
import { ui } from "@/lib/content";
import { setEffectsPaused } from "@/lib/effects";

/** Pausa o reactiva el movimiento y la transparencia de todo el sitio. */
export function EffectsToggle() {
  const paused = useEffectsPaused();
  const label = paused ? ui.effectsResume : ui.effectsPause;
  const Icon = paused ? Play : Pause;
  return (
    <button type="button" className="icon-btn effects-toggle" aria-label={label} title={label} onClick={() => setEffectsPaused(!paused)}>
      <Icon aria-hidden="true" className="size-4" />
      {/* Sin JavaScript el botón no haría nada. */}
      <noscript>
        <style>{".effects-toggle { display: none }"}</style>
      </noscript>
    </button>
  );
}
