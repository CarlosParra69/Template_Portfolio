// Los efectos están activos para todos; quien los pause lo decide aquí y queda recordado.
// No se lee `prefers-reduced-motion`: Windows lo activa al apagar sus efectos y el sitio se veía quieto.
export const EFFECTS_KEY = "efectos";
const CHANGE = "efectos";

export const effectsPaused = () => document.documentElement.dataset.effects === "off";

export function setEffectsPaused(paused: boolean) {
  const root = document.documentElement;
  if (paused) root.dataset.effects = "off";
  else delete root.dataset.effects;
  try {
    localStorage.setItem(EFFECTS_KEY, paused ? "off" : "on");
  } catch {
    // Sin almacenamiento la elección dura lo que dure la visita.
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function onEffectsChange(listener: () => void) {
  window.addEventListener(CHANGE, listener);
  return () => window.removeEventListener(CHANGE, listener);
}
