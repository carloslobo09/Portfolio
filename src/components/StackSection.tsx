import { stackGroups } from "@/data/tech";

import { TechList } from "./TechList";

// Misma geometria que el atomo de particulas: tres orbitas a 60 grados.
const orbits = [-17.2, -77.2, -137.2];

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="wrap grid gap-y-10 py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-28"
    >
      <h2 id="stack-titulo" className="title-dot lg:col-span-7">
        Stack
      </h2>

      <div
        data-particles="atom"
        aria-hidden
        className="mx-auto aspect-square w-full max-w-80 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
      >
        <svg
          viewBox="-100 -100 200 200"
          fill="none"
          className="particle-fallback size-full"
        >
          {orbits.map((angle) => (
            <ellipse
              key={angle}
              rx="92"
              ry="33"
              transform={`rotate(${angle})`}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="0.1 5.4"
              className="stroke-signal-400"
            />
          ))}
          <circle r="11" className="fill-signal-300" />
        </svg>
      </div>

      <dl className="border-b border-navy-600/70 lg:col-span-7 lg:row-start-2">
        {stackGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-8 gap-y-4 border-t border-navy-600/70 py-7 sm:grid-cols-[10rem_1fr]"
          >
            <dt className="text-fog sm:pt-1">{group.title}</dt>
            <dd>
              <TechList items={group.items} size="lg" />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
