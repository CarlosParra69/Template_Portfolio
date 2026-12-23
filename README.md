# Portafolio de Carlos Parra

Una página con Next.js 16, React 19, TypeScript y Tailwind CSS 4: vidrio líquido, fondo WebGL2, terminal interactiva, cursor magnético y fichas «¿Cómo está hecho?» en la terminal y la gráfica.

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
- Foto y capturas: `public/avatar/` y `public/placement-test/`.
- Diseño y efectos: la skill `.claude/skills/portfolio-design/`.

## Publicar en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio. Vercel detecta Next.js y no hace falta configurar variables de entorno.
3. Pulsa *Deploy*. Cada `push` a la rama principal vuelve a publicar.

## Efectos

Están activos para todos, aunque el sistema pida reducir el movimiento o la transparencia. El botón de pausa del encabezado los apaga (paneles sólidos y nada se mueve solo) y la elección se recuerda en ese navegador.
