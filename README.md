# Portfolio

Sitio personal de Carlos Ignacio Lobo.

## Stack

- Next.js 16 (App Router) con export estatico
- React 19 y TypeScript
- Tailwind CSS 4
- react-icons y Motion
- three.js para el fondo de particulas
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
├── data/          contenido tipado: perfil, proyectos, experiencia, educacion y stack
└── lib/           utilidades
public/media/      videos de demo de los proyectos
```

## Contenido

Los textos, los proyectos y los datos de contacto se editan en `src/data/`. Las tipografias son Space Mono (nombre), Unbounded (titulos de proyecto y lema), Doto (titulos de seccion y anos) y Host Grotesk (texto), y los colores estan definidos en `src/app/globals.css`.

## Deploy

El sitio se publica en GitHub Pages con GitHub Actions (`.github/workflows/deploy.yml`). Cada push a `prod` corre las revisiones de formato, lint y tipos, genera el export estatico y lo publica. Pages sirve el sitio bajo el nombre del repositorio: esa ruta base la entrega el propio Pages y llega al build en la variable `NEXT_PUBLIC_BASE_PATH`. En local la variable queda vacia.

La vista previa al compartir el enlace sale de `src/app/opengraph-image.png` (1200x630) y de su texto alternativo en `opengraph-image.alt.txt`. Las etiquetas necesitan direcciones completas: el dominio llega al build en `NEXT_PUBLIC_SITE_ORIGIN`, tambien desde Pages.

## Nombre

El nombre del inicio (`src/components/HeroName.tsx`) entra decodificandose letra por letra. Antes del apellido, un lobo dibujado con caracteres (`src/components/name/wolf.ts`) aulla en su lugar y recien despues aparece el apellido. Sin JavaScript o con movimiento reducido el nombre se lee completo, sin entrada.

## Particulas

El fondo es un solo sistema de particulas en WebGL (`src/components/particles/`). Arma un atomo en la seccion Stack y un infinito en el cierre, y responde al cursor y a los clics. Se carga despues del contenido. Sin WebGL, sin JavaScript o con movimiento reducido el sitio muestra las figuras en SVG y una grilla de puntos en CSS.
