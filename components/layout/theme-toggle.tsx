"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { ui } from "@/lib/content";

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Cambia entre claro y oscuro; `app/layout.tsx` aplica la elección guardada antes de pintar. */
export function ThemeToggle() {
  const light = useSyncExternalStore(
    subscribe,
    () => root().dataset.theme === "light",
    () => false,
  );
  const toggle = () => {
    const theme = light ? "dark" : "light";
    root().dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Sin almacenamiento la elección dura lo que la pestaña.
    }
  };
  const Icon = light ? Moon : Sun;

  return (
    <button type="button" aria-label={ui.lightMode} aria-pressed={light} onClick={toggle} className="icon-btn">
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}
