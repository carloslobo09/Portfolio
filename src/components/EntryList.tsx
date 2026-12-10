import type { Entry } from "@/data/experience";

/*
 * Lista cronologica compartida por Experiencia y Educacion: el periodo en
 * grande a la izquierda y el detalle a la derecha. En celular el periodo
 * grande se oculta y la fecha va en la linea del lugar.
 */
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ol className="border-b border-navy-600/70">
      {entries.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="grid gap-x-12 gap-y-2 border-t border-navy-600/70 py-7 sm:grid-cols-[15rem_1fr] lg:grid-cols-12"
        >
          <p
            aria-hidden={item.dates ? true : undefined}
            className="hidden font-dot text-[2.5rem] leading-none font-black tracking-[-0.03em] text-signal-400 sm:block lg:col-span-4"
          >
            {item.period}
          </p>
          <div className="lg:col-span-8">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              {item.place && <span>{item.place} </span>}
              {item.notes?.map((note) => (
                <span key={note} className="text-fog">
                  {note}{" "}
                </span>
              ))}
              <span
                className={
                  item.dates
                    ? "text-signal-300 tabular-nums"
                    : "text-signal-300 tabular-nums sm:hidden"
                }
              >
                {item.dates ?? item.period}
              </span>
            </p>
            {item.detail && (
              <p className="mt-3 max-w-[62ch] text-fog">{item.detail}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
