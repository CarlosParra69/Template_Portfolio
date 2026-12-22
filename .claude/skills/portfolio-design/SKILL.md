---
name: portfolio-design
description: Use when changing the look, motion, effects or visible text of this portfolio, or when adding a section, an effect or a "¿Cómo está hecho?" card.
---

# Diseño del portafolio

Un solo acento (rojo sobre negro suavizado) y un solo elemento firma, «¿Cómo está hecho?». Lo demás se queda en calma.

## Tokens (`app/globals.css`, bloque `@theme`)

| Token | Valor | Uso |
|---|---|---|
| ink | `#0c0a09` | fondo |
| surface | `#1c1917` | vidrio sin transparencia |
| paper | `#f2f2f2` | texto |
| muted | `#a8a29e` | texto secundario |
| red | `#e11d48` | acento y botones |
| rose | `#fb7185` | brillos, foco, prompt |
| wine | `#4c0519` | profundidad del líquido |

Tipografías (`app/layout.tsx`): Bricolage Grotesque en títulos (ejes `opsz` y `wdth`), Instrument Sans en texto, JetBrains Mono solo en terminal y código.

## Vidrio líquido

- Solo en lo que flota: encabezado, terminal, archivo de reglas, gráfica y diálogos. Se usa con `components/ui/glass-panel.tsx` o la clase `.glass`; `.glass-strong` cuando encima de capturas claras hay que leer.
- Receta: tinte translúcido, `blur` 18px y `saturate` 1.7, brillo `::before` en `--gx`/`--gy` que sigue al cursor.
- En Chromium se suma la refracción `url(#liquid-glass)` de `components/effects/glass-filter.tsx`, activada antes de pintar con `data-refraction`.
- Con transparencia reducida el panel es sólido.
- No pongas `overflow: hidden` en un panel con animaciones `view()`: usa `overflow: clip`.

## Movimiento

- El movimiento responde a la persona (cursor, toque, clic, desplazamiento). Nada de fundidos genéricos por sección.
- Las animaciones de desplazamiento van en CSS, dentro de `@supports (animation-timeline: view())` y `prefers-reduced-motion: no-preference`.
- Con movimiento reducido nada se mueve solo: líquido fijo, sin lente ni onda, terminal inmediata.
- El contenido se lee sin JavaScript y sin animaciones.

## Ficha «¿Cómo está hecho?»

Cada efecto nuevo trae su ficha:

1. Añade el id a `TechniqueId` y su entrada en `lib/techniques.ts`; los textos van en `lib/content.ts`.
2. `code` son líneas copiadas tal cual de `source`; `tests/unit/techniques.test.ts` falla si dejan de coincidir.
3. `support()` responde `sí`, `parcial` o `no` según lo que el navegador hace de verdad.
4. Pon `<HowItWorks id="…" />` junto al efecto; el índice de la sección de agentes se llena solo.

## Contenido

- Todo texto visible sale de `lib/content.ts`, en español con ortografía completa.
- Nunca: «ingeniero» (Carlos es tecnólogo), «busco trabajo», cifras de usuarios, nombres internos, ni capturas o cifras de proyectos privados. Del coautor, solo «Nicolás».
- Sin etiquetas en mayúsculas sobre los títulos, sin datos unidos con puntos medios, sin flechas en enlaces.
- La lista de términos privados vive en `docs/terminos-privados.txt`, fuera de git; `e2e/content.spec.ts` la usa.

## Verificar

```bash
pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
```

Mira además la página a 390, 820 y 1440 px.
