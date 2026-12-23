import { techniqueTexts } from "@/lib/content";

export type TechniqueId = "demo" | "terminal" | "donut";
export type Support = "sí" | "parcial" | "no";

type Technique = { name: string; how: string; source: string; code: string; support: () => Support };

const lines = (...code: string[]) => code.join("\n");

/** Ficha de cada efecto. `code` es copia literal de `source` y una prueba lo verifica. */
export const techniques: Record<TechniqueId, Technique> = {
  demo: {
    ...techniqueTexts.demo,
    source: "components/demo/placement-demo.tsx",
    code: lines(
      "    const timer = setTimeout(() => go((step + 1) % demo.scenes.length), scene.ms);",
      "    return () => clearTimeout(timer);",
    ),
    support: () => (CSS.supports("width", "1cqw") ? "sí" : "parcial"),
  },
  terminal: {
    ...techniqueTexts.terminal,
    source: "lib/terminal.ts",
    code: lines(
      "  const [name] = raw.trim().toLowerCase().split(/\\s+/);",
      "  if (!name) return { lines: [] };",
      "  if (isCommand(name)) return commands[name](device);",
    ),
    support: () => "sí",
  },
  donut: {
    ...techniqueTexts.donut,
    source: "components/charts/commit-donut.tsx",
    code: lines(
      "              strokeDasharray={`${Math.max(row.length - GAP, 0)} ${LENGTH}`}",
      "              strokeDashoffset={-(row.start + GAP / 2)}",
      '              transform="rotate(-90 100 100)"',
    ),
    support: () => ("startViewTransition" in document ? "sí" : "parcial"),
  },
};

/** Quita la sangría común para mostrar el fragmento. */
export function dedent(code: string) {
  const rows = code.split("\n");
  const indent = Math.min(...rows.map((row) => row.length - row.trimStart().length));
  return rows.map((row) => row.slice(indent)).join("\n");
}
