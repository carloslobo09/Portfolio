import { courses, degrees } from "@/data/education";

import { EntryList } from "./EntryList";

export function Education() {
  return (
    <section
      id="educacion"
      aria-labelledby="educacion-titulo"
      className="wrap py-20 lg:py-28"
    >
      <h2 id="educacion-titulo" className="mb-12 title-dot lg:mb-16">
        Educación
      </h2>
      <EntryList entries={degrees} />

      <h3 className="mt-16 font-display text-xl font-bold sm:text-2xl">
        Cursos
      </h3>
      <ul className="mt-6 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li
            key={`${course.year}-${course.title}`}
            className="border-t border-navy-600/70 py-5"
          >
            <p className="text-lg font-semibold tracking-tight">
              {course.title}
            </p>
            <p className="mt-1 flex flex-wrap gap-x-3 text-fog">
              <span>{course.place}</span>{" "}
              <span className="text-signal-300 tabular-nums">
                {course.year}
              </span>
            </p>
            {course.note && (
              <p className="mt-1 text-sm text-haze">{course.note}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
