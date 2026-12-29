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

Tipografía (`app/layout.tsx`): Ubuntu Sans Mono, la de la terminal de Ubuntu, en todo el sitio (grosores 400 a 700). Solo la demo del Placement Test usa la letra del sistema, porque imita la aplicación real. Los títulos de la portada se teclean (`components/ui/typing-titles.tsx`, lista en `profile.titles`): solo trabajo hecho de verdad.

Hay tema oscuro (por defecto) y claro, con botón en el encabezado (`components/layout/theme-toggle.tsx`). El claro redefine los tokens en `html[data-theme="light"]`: ink `#f7f5f5`, paper `#1c1917`, muted `#57534e`, rose `#be123c`. Para que algo siga al tema usa los tokens o `rgb(var(--tint) / x)`, nunca blanco fijo (salvo brillos). Lo prueba `e2e/theme.spec.ts`.

## Vidrio líquido

- Solo en lo que flota: encabezado, terminal y diálogos. Se usa con `components/ui/glass-panel.tsx` o la clase `.glass`; `.glass-strong` cuando encima de capturas claras hay que leer.
- Receta: tinte translúcido, `blur` 18px y `saturate` 1.7, brillo `::before` en `--gx`/`--gy` que sigue al cursor.
- En Chromium se suma la refracción `url(#liquid-glass)` de `components/effects/glass-filter.tsx`, activada antes de pintar con `data-refraction`.
- No pongas `overflow: hidden` en un panel con animaciones `view()`: usa `overflow: clip`.

## Movimiento

- El movimiento responde a la persona (cursor, toque, clic, desplazamiento). Nada de fundidos genéricos por sección.
- Las animaciones son obligatorias (decisión de Carlos): corren aunque el sistema pida reducirlas y no hay botón de pausa. No uses `prefers-reduced-motion` ni `prefers-reduced-transparency`.
- Las animaciones de desplazamiento van en CSS, dentro de `@supports (animation-timeline: view())`.
- El contenido se lee sin JavaScript y sin animaciones.

## Demo del Placement Test

- Es una recreación en HTML y CSS (`components/demo/`), no capturas ni video. El guion está en `demo`, en `lib/content.ts`.
- Cada escena arranca sus animaciones al montarse; `placement-demo.tsx` solo cambia de escena.
- Preguntas y resultados son inventados y la nota visible lo dice. Nunca copies preguntas reales, precios, códigos de descuento, caras ni correos. Las grabaciones `.mkv` no se publican.

## Celulares (modo ligero)

`app/layout.tsx` marca `<html data-lite="true">` en celulares (táctil con lado corto menor a 600 px); PC y tablet van completos. Cada efecto nuevo necesita su versión ligera:

- Sin refracción; solo el encabezado desenfoca.
- El líquido pinta menos píxeles a 20 cuadros y se pausa al desplazar (`components/effects/liquid-canvas.tsx`).
- Las animaciones de desplazamiento mueven solo `translate`, `scale` u `opacity`: cambiar el grosor o el ancho de la letra traba el celular.
- Lo prueba `e2e/lite.spec.ts`.

## Ficha «¿Cómo está hecho?»

Cada efecto nuevo trae su ficha:

1. Añade el id a `TechniqueId` y su entrada en `lib/techniques.ts`; los textos van en `lib/content.ts`.
2. `code` son líneas copiadas tal cual de `source`; `tests/unit/techniques.test.ts` falla si dejan de coincidir.
3. `support()` responde `sí`, `parcial` o `no` según lo que el navegador hace de verdad.
4. Pon `<HowItWorks id="…" />` junto al efecto. No hay índice de fichas: una ficha sin botón no se ve.

## Contenido

- Todo texto visible sale de `lib/content.ts`, en español con ortografía completa.
- Lenguaje para reclutadores: qué soluciones ofrece y para qué negocio, sin jerga; las tecnologías van solo en habilidades.
- Nunca: «ingeniero» (Carlos es tecnólogo), «busco trabajo», nombres internos, ni capturas o cifras de proyectos privados. La única cifra de usuarios es «2500+» del Placement Test, publicada porque Carlos la pidió. De la aplicación de contratación, solo la descripción, la portada y el enlace a la aplicación. No se nombra a quien construyó el examen junto a Carlos.
- Sin etiquetas en mayúsculas sobre los títulos, sin datos unidos con puntos medios, sin flechas en enlaces.
- La lista de términos privados vive en `docs/terminos-privados.txt`, fuera de git; `e2e/content.spec.ts` la usa.

## Verificar

```bash
pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
```

Mira además la página a 390, 820 y 1440 px.
