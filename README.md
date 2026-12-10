# Portfolio

Sitio personal de Carlos Ignacio Lobo.

## Stack

- Next.js 16 (App Router) con export estatico
- React 19 y TypeScript
- Tailwind CSS 4
- react-icons y Motion
- ESLint y Prettier
- Playwright, para revisar el sitio en anchos de escritorio y de celular

## Requisitos

Node 26 (ver `.nvmrc`). Con nvm: `nvm use`.

## Comandos

```bash
npm install
npm run dev            # servidor de desarrollo en http://localhost:3000
npm run build          # genera el sitio estatico en out/
npm run preview        # sirve out/ para revisar el build
npm run lint
npm run typecheck
npm run format
```

## Estructura

```
src/
├── app/           layout, pagina, icono y estilos globales
├── assets/        capturas de los proyectos, importadas desde el codigo
├── components/    componentes de UI
├── data/          contenido tipado: perfil, proyectos, trayectoria y stack
└── lib/           utilidades
public/media/      videos de demo de los proyectos
```

## Contenido

Los textos, los proyectos y los datos de contacto se editan en `src/data/`. La tipografia es Archivo (variable, con eje de ancho) y los colores estan definidos en `src/app/globals.css`.
