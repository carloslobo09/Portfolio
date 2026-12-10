import { stackGroups } from "@/data/tech";

import { TechList } from "./TechList";

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="wrap py-20 lg:py-28"
    >
      <h2
        id="stack-titulo"
        className="mb-12 text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-extrabold tracking-tight font-stretch-expanded lg:mb-16"
      >
        Stack
      </h2>
      <dl className="border-b border-navy-600/70">
        {stackGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-12 gap-y-4 border-t border-navy-600/70 py-7 lg:grid-cols-12"
          >
            <dt className="text-fog lg:col-span-4 lg:pt-1">{group.title}</dt>
            <dd className="lg:col-span-8">
              <TechList items={group.items} size="lg" />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
