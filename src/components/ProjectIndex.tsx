"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { LuArrowDownRight } from "react-icons/lu";

export type IndexEntry = {
  slug: string;
  name: string;
  year: number;
  kind: string;
  image?: StaticImageData;
};

const spring = { stiffness: 520, damping: 42, mass: 0.5 };

export function ProjectIndex({ entries }: { entries: IndexEntry[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const followX = useSpring(x, spring);
  const followY = useSpring(y, spring);

  // La vista previa queda a la izquierda del indice y sigue al cursor en
  // vertical; en horizontal solo deriva un poco para no tapar los nombres.
  function locate(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      drift: (event.clientX - bounds.left - bounds.width / 2) * 0.06,
      top: event.clientY - bounds.top,
    };
  }

  function handleEnter(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { drift, top } = locate(event);
    x.jump(drift);
    y.jump(top);
    followX.jump(drift);
    followY.jump(top);
  }

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { drift, top } = locate(event);
    x.set(drift);
    y.set(top);
  }

  return (
    <div
      className="relative h-full"
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="grid h-full auto-rows-fr border-b border-navy-600/70">
        {entries.map((entry, index) => (
          <li key={entry.slug} className="border-t border-navy-600/70">
            <a
              href={`#${entry.slug}`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              className="group grid h-full grid-cols-[3.25rem_1fr_auto] content-center items-baseline gap-x-4 py-2"
            >
              <span className="text-sm text-haze tabular-nums transition-colors duration-150 group-hover:text-signal-300">
                {entry.year}
              </span>{" "}
              <span className="min-w-0 transition-transform duration-200 ease-out-quint group-hover:translate-x-1.5">
                <span className="block text-lg leading-6 font-semibold tracking-tight">
                  {entry.name}
                </span>{" "}
                <span className="block text-sm text-fog">{entry.kind}</span>
              </span>
              <LuArrowDownRight
                aria-hidden
                className="size-5 self-center text-haze transition-[color,translate] duration-200 ease-out-quint group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-signal-300"
              />
            </a>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 right-full z-20 mr-10 hidden xl:pointer-fine:block"
        style={{ x: followX, y: followY }}
      >
        <div
          className={`relative aspect-16/9 w-104 origin-right -translate-y-1/2 overflow-hidden rounded-sm bg-navy-950 shadow-[0_28px_56px_-24px_rgb(0_4_13/0.9)] ring-1 ring-navy-500/60 transition-[opacity,scale] duration-200 ease-out-quint ${
            active === null ? "scale-95 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {entries.map((entry, index) => (
            <div
              key={entry.slug}
              className={`absolute inset-0 transition-opacity duration-150 ${
                active === index ? "opacity-100" : "opacity-0"
              }`}
            >
              {entry.image ? (
                <Image
                  src={entry.image}
                  alt=""
                  sizes="416px"
                  className="size-full object-cover object-top"
                />
              ) : (
                <div className="flex size-full flex-col justify-between bg-signal-500 p-6 text-navy-950">
                  <span className="text-sm font-semibold tabular-nums">
                    {entry.year}
                  </span>
                  <span>
                    <span className="block text-5xl leading-none font-black tracking-tight uppercase font-stretch-expanded">
                      {entry.name}
                    </span>
                    <span className="mt-2 block font-medium">{entry.kind}</span>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
