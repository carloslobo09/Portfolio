"use client";

import { useEffect, useRef } from "react";

/*
 * Monta el sistema de particulas detras del contenido. El motor (three.js)
 * se carga diferido, despues del primer pintado. Si el visitante pide menos
 * movimiento o no hay WebGL no se monta nada: queda la grilla de puntos en
 * CSS y las figuras dibujadas en SVG.
 */
export function ParticleField() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let cancelled = false;
    let stop: (() => void) | undefined;

    async function boot() {
      try {
        await document.fonts.ready;
        const { startParticles } = await import("./engine");
        if (cancelled || !node) return;
        const handle = startParticles(node, () => {
          delete root.dataset.particles;
        });
        stop = handle.stop;
        root.dataset.particles = "on";
      } catch {
        delete root.dataset.particles;
      }
    }

    const timer = window.setTimeout(() => void boot(), 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stop?.();
      delete root.dataset.particles;
    };
  }, []);

  return <div ref={host} aria-hidden className="particle-field" />;
}
