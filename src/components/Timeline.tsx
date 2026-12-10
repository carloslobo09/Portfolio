import { milestones } from "@/data/experience";

export function Timeline() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="trayectoria-titulo"
      className="bg-navy-700"
    >
      <div className="wrap grid gap-y-10 py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-28">
        <div className="lg:col-span-4">
          <h2
            id="trayectoria-titulo"
            className="text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-extrabold tracking-tight font-stretch-expanded lg:sticky lg:top-8"
          >
            Trayectoria
          </h2>
        </div>

        <ol className="border-b border-navy-500/70 lg:col-span-8">
          {milestones.map((item) => (
            <li
              key={`${item.period}-${item.title}`}
              className="grid gap-x-8 gap-y-2 border-t border-navy-500/70 py-6 sm:grid-cols-[7rem_1fr]"
            >
              <p className="hidden text-signal-300 tabular-nums sm:block sm:pt-1">
                {item.period}
              </p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 flex flex-wrap gap-x-3">
                  <span className="text-signal-300 tabular-nums sm:hidden">
                    {item.period}
                  </span>{" "}
                  <span>{item.place}</span>{" "}
                  <span className="text-fog">{item.kind}</span>
                </p>
                <p className="mt-3 max-w-[62ch] text-fog">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
