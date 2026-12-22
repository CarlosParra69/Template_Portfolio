import { techniqueTexts } from "@/lib/content";

export type TechniqueId = "glass" | "liquid" | "terminal" | "cursor" | "scroll" | "titles" | "donut";
export type Support = "sí" | "parcial" | "no";

type Technique = { name: string; how: string; source: string; code: string; support: () => Support };

const matches = (query: string) => window.matchMedia(query).matches;
const still = () => matches("(prefers-reduced-motion: reduce)");
const lines = (...code: string[]) => code.join("\n");

/** Ficha de cada efecto. `code` es copia literal de `source` y una prueba lo verifica. */
export const techniques: Record<TechniqueId, Technique> = {
  glass: {
    ...techniqueTexts.glass,
    source: "components/effects/glass-filter.tsx",
    code: lines(
      '      <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">',
      '        <feImage href={`data:image/svg+xml,${encodeURIComponent(lensMap)}`} preserveAspectRatio="none" result="map" />',
      '        <feDisplacementMap in="SourceGraphic" in2="map" scale="40" xChannelSelector="R" yChannelSelector="B" />',
      "      </filter>",
    ),
    support: () => {
      if (!CSS.supports("backdrop-filter", "blur(1px)") && !CSS.supports("-webkit-backdrop-filter", "blur(1px)")) return "no";
      const refracts = document.documentElement.dataset.refraction === "true";
      return refracts && !matches("(prefers-reduced-transparency: reduce)") ? "sí" : "parcial";
    },
  },
  liquid: {
    ...techniqueTexts.liquid,
    source: "components/effects/liquid-shader.ts",
    code: lines(
      "  vec2 q = vec2(fbm(s + vec2(0.0, t)), fbm(s + vec2(5.2, 1.3) - t));",
      "  vec2 base = s + 2.2 * q + vec2(t * 0.5, -t * 0.3);",
      "  float level = fbm(base);",
      "  float h = level + wave * 0.12;",
    ),
    support: () => (document.querySelector("[data-liquid]")?.getAttribute("data-liquid") === "on" ? "sí" : "parcial"),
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
  cursor: {
    ...techniqueTexts.cursor,
    source: "components/effects/cursor-lens.tsx",
    code: lines(
      "        if (rect.width < 260 && rect.height < 90) {",
      "          const pull = (distance: number) => Math.max(-6, Math.min(6, distance * 0.18));",
      "          target.style.translate = `${pull(pointer.x - goal.x)}px ${pull(pointer.y - goal.y)}px`;",
      "        }",
    ),
    support: () => (still() ? "no" : matches("(pointer: fine)") ? "sí" : "parcial"),
  },
  scroll: {
    ...techniqueTexts.scroll,
    source: "app/globals.css",
    code: lines(
      "      .title-scroll > span {",
      "        animation: title-grow linear both;",
      "        animation-timeline: view();",
      "        animation-range: entry 0% cover 35%;",
      "      }",
    ),
    support: () => (CSS.supports("animation-timeline", "view()") && !still() ? "sí" : "parcial"),
  },
  titles: {
    ...techniqueTexts.titles,
    source: "components/ui/name-title.tsx",
    code: lines(
      "        const near = Math.max(0, 1 - Math.hypot(x - box.x - box.width / 2, y - box.y - box.height / 2) / RADIUS);",
      '        letter.style.fontVariationSettings = near ? `"wdth" ${Math.round(85 + 15 * near)}` : "";',
      '        letter.style.fontWeight = near ? `${Math.round(750 - 450 * near)}` : "";',
    ),
    support: () => (still() ? "no" : matches("(pointer: fine)") ? "sí" : "parcial"),
  },
  donut: {
    ...techniqueTexts.donut,
    source: "components/charts/commit-donut.tsx",
    code: lines(
      "              strokeDasharray={`${Math.max(row.length - GAP, 0)} ${LENGTH}`}",
      "              strokeDashoffset={-(row.start + GAP / 2)}",
      '              transform="rotate(-90 100 100)"',
    ),
    support: () => (still() ? "parcial" : "sí"),
  },
};

export const techniqueIds = Object.keys(techniques) as TechniqueId[];

/** Quita la sangría común para mostrar el fragmento. */
export function dedent(code: string) {
  const rows = code.split("\n");
  const indent = Math.min(...rows.map((row) => row.length - row.trimStart().length));
  return rows.map((row) => row.slice(indent)).join("\n");
}
