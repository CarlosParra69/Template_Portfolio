"use client";

import { useSyncExternalStore } from "react";
import { effectsPaused, onEffectsChange } from "@/lib/effects";

export function useEffectsPaused() {
  return useSyncExternalStore(onEffectsChange, effectsPaused, () => false);
}
