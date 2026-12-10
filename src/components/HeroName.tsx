"use client";

import { useEffect, useRef } from "react";

import { createWolf, GLYPHS, HOWL_ENDS, WOLF_GONE } from "./name/wolf";

type HeroNameProps = {
  lines: string[];
};

const FONT_WAIT = 1500;

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

/*
 * El nombre del hero. El HTML trae el nombre completo; al montar, los
 * nombres de pila se decodifican letra por letra, un lobo hecho de caracteres
 * aulla en el lugar del apellido y recien despues se decodifica el apellido.
 * Con movimiento reducido no hay entrada: queda el nombre tal cual.
 * Cada renglon termina en un espacio para que el texto del h1 se lea
 * "Carlos Ignacio Lobo" y no las tres palabras pegadas.
 */
export function HeroName({ lines }: HeroNameProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = heading.current;
    const canvas = surface.current;
    const text = root?.querySelector<HTMLElement>(".hero-name-lines");
    if (!root || !canvas || !text) return;

    const glyphs = [...root.querySelectorAll<HTMLElement>(".hero-name-glyph")];
    const surname = glyphs.filter((glyph) =>
      glyph.closest(".hero-name-surname"),
    );
    const given = glyphs.filter((glyph) => !surname.includes(glyph));

    function settle(state: "wait" | "done") {
      for (const glyph of glyphs) {
        glyph.textContent = glyph.dataset.glyph ?? "";
        glyph.classList.remove("is-off", "is-busy");
      }
      if (root) root.dataset.intro = state;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settle("done");
      return;
    }

    let cancelled = false;
    let playing = false;
    let frameId = 0;
    let surnameTimer = 0;
    const wolf = createWolf(canvas, text);

    // Cada letra muestra caracteres al azar hasta que le toca resolverse.
    function decode(
      letters: HTMLElement[],
      lead: number,
      step: number,
      done?: () => void,
    ) {
      const started = performance.now();
      let swapped = 0;
      for (const letter of letters) letter.classList.remove("is-off");

      function tick(now: number) {
        if (cancelled) return;
        const elapsed = now - started;
        const swap = now - swapped > 48;
        if (swap) swapped = now;
        let pending = false;

        letters.forEach((letter, index) => {
          if (elapsed >= lead + index * step) {
            letter.textContent = letter.dataset.glyph ?? "";
            letter.classList.remove("is-busy");
          } else {
            pending = true;
            letter.classList.add("is-busy");
            if (swap) letter.textContent = randomGlyph();
          }
        });

        if (pending) requestAnimationFrame(tick);
        else done?.();
      }

      requestAnimationFrame(tick);
    }

    function run() {
      if (cancelled) return;
      wolf?.resize();
      const started = performance.now();
      decode(given, 200, 60);

      function frame(now: number) {
        if (cancelled || !wolf) return;
        const time = now - started;
        if (time > WOLF_GONE) {
          wolf.dispose();
          return;
        }
        wolf.draw(time);
        frameId = requestAnimationFrame(frame);
      }
      frameId = requestAnimationFrame(frame);

      // Sin lienzo no hay lobo: el apellido entra enseguida.
      surnameTimer = window.setTimeout(
        () => decode(surname, 260, 95, () => settle("done")),
        wolf ? HOWL_ENDS + 160 : 700,
      );
    }

    function play() {
      if (!root || !text) return;
      playing = true;
      root.dataset.intro = "run";
      for (const glyph of surname) glyph.classList.add("is-off");

      // La grilla del lobo se mide con la fuente del nombre ya cargada.
      const style = getComputedStyle(text);
      const face = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const patience = new Promise((resolve) =>
        window.setTimeout(resolve, FONT_WAIT),
      );
      void Promise.race([document.fonts.load(face), patience])
        .catch(() => undefined)
        .then(run);
    }

    function handleResize() {
      if (playing) wolf?.resize();
    }

    // La entrada corre una vez, cuando el nombre esta a la vista.
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        play();
      },
      { threshold: 0.3 },
    );
    watcher.observe(root);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      watcher.disconnect();
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(surnameTimer);
      cancelAnimationFrame(frameId);
      wolf?.dispose();
      settle("wait");
    };
  }, []);

  const last = lines.length - 1;

  return (
    <h1
      ref={heading}
      id="nombre"
      aria-label={lines.join(" ")}
      data-intro="wait"
      className="hero-name"
    >
      <span aria-hidden className="hero-name-lines">
        {lines.map((line, index) => (
          <span
            key={line}
            className={
              index === last
                ? "hero-name-line hero-name-surname"
                : "hero-name-line"
            }
          >
            {[...line].map((glyph, position) => (
              <span
                key={position}
                data-glyph={glyph}
                className="hero-name-glyph"
              >
                {glyph}
              </span>
            ))}
            {index === last && (
              <>
                <span className="hero-name-caret" />
                <span className="hero-name-wolf">
                  <canvas ref={surface} width={0} height={0} />
                </span>
              </>
            )}{" "}
          </span>
        ))}
      </span>
    </h1>
  );
}
