import { about, facts } from "@/data/profile";

export function About() {
  const [lead, ...rest] = about;

  return (
    <section
      id="acerca"
      aria-labelledby="acerca-titulo"
      className="wrap grid gap-y-10 py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-28"
    >
      <div className="lg:col-span-4">
        <h2
          id="acerca-titulo"
          className="title-dot text-[clamp(2.5rem,5vw,4.5rem)]"
        >
          Acerca de
        </h2>
        <dl className="mt-10 border-b border-navy-600/70">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-navy-600/70 py-4">
              <dt className="text-sm text-haze">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="lg:col-span-8">
        <p className="max-w-[34ch] text-2xl/9 font-medium tracking-tight sm:max-w-[40ch] sm:text-3xl/[1.3]">
          {lead}
        </p>
        <div className="mt-8 grid max-w-[66ch] gap-4 text-base/7 text-fog sm:text-lg/8">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
