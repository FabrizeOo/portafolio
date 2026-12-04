# Fabrizio León — Portafolio

Portafolio personal de **Fabrizio León**, estudiante de Ingeniería de Sistemas e Informática (UTP, Lima) y full-stack developer.

## Qué tiene

- **Hero con WebGL2**: curvas de nivel animadas (un mapa topográfico) que se elevan bajo el puntero. Se pausa fuera de pantalla y respeta `prefers-reduced-motion`.
- **Trayectoria como git-graph**: al hacer scroll, una rama se dibuja sola de 2021 a 2026, enciende cada commit y abre ramas de feature que vuelven a fusionarse. Horizontal en escritorio, vertical en móvil.
- **Carrusel de proyectos fijado**: el scroll vertical desliza capturas reales de los sitios publicados, con enlace a la demo y al código.
- **Terminal interactiva**: escribe `whoami`, `stack`, `proyectos`, `seguridad` o `contacto` (con historial ↑↓ y autocompletado con Tab).
- **Paleta de comandos** con `⌘K` / `Ctrl+K` (cmdk): navegar, abrir WhatsApp, copiar el correo, descargar el CV.
- **Datos reales de GitHub**: lenguajes por bytes y últimos pushes, leídos de la API y regenerados una vez al día (`'use cache'` + `cacheLife('days')`), con una instantánea de respaldo si la API falla.
- **Seguridad**: CSP, HSTS, `X-Frame-Options`, `Permissions-Policy` y más en `next.config.ts`.
- **Accesibilidad**: auditado con axe-core (WCAG 2.2 AA) en escritorio y móvil, navegación por teclado, enlace "Saltar al contenido".

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Lenis · cmdk · Sonner · lucide-react · WebGL2 · Playwright + axe-core

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000. En desarrollo se usa la instantánea de GitHub para no gastar el límite de la API; usa `GITHUB_LIVE=1 npm run dev` para datos en vivo.

## Editar el contenido

Todo el texto (proyectos, trayectoria, stack, contacto) está en [`src/content.ts`](src/content.ts). La paleta y las fuentes están en el bloque `@theme` de [`src/app/globals.css`](src/app/globals.css).

Para actualizar las capturas de los proyectos:

```bash
node scripts/capture.mjs
```

## Verificación

```bash
npm run build && npm start      # en otra terminal:
node scripts/a11y.mjs http://localhost:3000
```

## Despliegue en Vercel

1. Importa este repositorio en https://vercel.com/new (detecta Next.js solo, sin configuración).
2. Opcional: añade la variable `GITHUB_TOKEN` (un token sin permisos especiales) para subir el límite de la API de GitHub, y `NEXT_PUBLIC_SITE_URL` si usas un dominio propio.
