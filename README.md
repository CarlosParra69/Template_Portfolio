# Portafolio de Carlos Parra

Una página con Next.js 16, React 19, TypeScript y Tailwind CSS 4: vidrio líquido, fondo WebGL2, terminal interactiva, cursor magnético y una ficha «¿Cómo está hecho?» por cada efecto.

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

## Si no ves el vidrio o las animaciones

El sitio respeta los ajustes del sistema. En Windows revisa **Configuración → Accesibilidad → Efectos visuales**: activa *Efectos de transparencia* y *Efectos de animación*. Con ellos apagados, los paneles son sólidos y nada se mueve solo.
