import { jobs } from "@/data/experience";

import { EntryList } from "./EntryList";

export function Experience() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="wrap py-20 lg:py-28"
    >
      <h2 id="experiencia-titulo" className="mb-12 title-dot lg:mb-16">
        Experiencia
      </h2>
      <EntryList entries={jobs} />
    </section>
  );
}
