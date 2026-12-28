# Portafolio de Carlos Parra

Una página con Next.js 16, React 19, TypeScript y Tailwind CSS 4: vidrio líquido, fondo WebGL2, terminal interactiva, cursor magnético, soluciones en producción con una demo animada del Placement Test y fichas «¿Cómo está hecho?».

## Correrlo

Necesitas Node 24 y pnpm.

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:3000`.

## Probarlo

Las pruebas de navegador usan el Chrome instalado y necesitan el build.

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

## Cambiar contenido

- Textos y datos: `lib/content.ts`.
- CV: reemplaza `public/pdfs/cv_carlos_parra.pdf`.
- Foto: `public/avatar/`. Demo del Placement Test: `demo` en `lib/content.ts` y `components/demo/`.
- Diseño y efectos: la skill `.claude/skills/portfolio-design/`.

## Publicar en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio. Vercel detecta Next.js y no hace falta configurar variables de entorno.
3. Pulsa *Deploy*. Cada `push` a la rama principal vuelve a publicar.

## Efectos

Las animaciones corren siempre, aunque el sistema pida reducirlas, y no hay botón para pausarlas.
