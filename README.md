# Fabrizio León — Portafolio

Portafolio personal de **Fabrizio León**, estudiante de Ingeniería de Sistemas e Informática (UTP, Lima) y full-stack developer.

## Qué tiene

- **Inicio** con nombre, puesto que busco, botón de WhatsApp y descarga del CV. El fondo son curvas de nivel en WebGL2 que se pausan fuera de pantalla.
- **Sobre mí**: qué hago, qué puestos busco (full-stack, analista de datos, soporte TI) y estudios.
- **Proyectos**: cuatro sitios publicados con qué es, qué hice, stack y enlaces al sitio y al código. La captura se abre como una ventana al hacer scroll.
- **Trayectoria** de 2021 a 2026, que se dibuja al hacer scroll.
- **Habilidades** agrupadas, con el proyecto donde usé cada grupo.
- **Certificados** (Google Cloud, Cisco, IBM, freeCodeCamp y otros).
- **Paleta de comandos** con `⌘K` / `Ctrl+K`: navegar, abrir WhatsApp, copiar el correo, descargar el CV.
- **Seguridad**: CSP, HSTS, `X-Frame-Options`, `Permissions-Policy` y más en `next.config.ts`.
- **Accesibilidad**: revisado con axe-core en escritorio y móvil, navegación por teclado y `prefers-reduced-motion` en todas las animaciones.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lenis · cmdk · Sonner · lucide-react · WebGL2 · Playwright + axe-core

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Editar el contenido

Todo el texto (proyectos, trayectoria, habilidades, certificados, contacto) está en [`src/content.ts`](src/content.ts). La paleta y las fuentes están en el bloque `@theme` de [`src/app/globals.css`](src/app/globals.css).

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
2. Opcional: añade `NEXT_PUBLIC_SITE_URL` si usas un dominio propio.
