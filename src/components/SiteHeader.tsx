// En celular solo entran tres: las marcadas con wide aparecen desde sm.
const sections = [
  { href: "#ada", label: "Proyectos" },
  { href: "#acerca", label: "Acerca de" },
  { href: "#experiencia", label: "Experiencia", wide: true },
  { href: "#educacion", label: "Educación", wide: true },
  { href: "#stack", label: "Stack", wide: true },
  { href: "#contacto", label: "Contacto" },
];

// Tres filas de puntos, una por palabra del nombre, con la inicial en azul.
const rows = [4, 4, 3];

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      {rows.map((dots, row) =>
        Array.from({ length: dots }, (_, column) => (
          <circle
            key={`${row}-${column}`}
            cx={3.5 + column * 7}
            cy={5 + row * 9}
            r="2.6"
            {...(column === 0
              ? { className: "fill-signal-500" }
              : { fill: "currentColor" })}
          />
        )),
      )}
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-6 pt-6">
      <a
        href="#contenido"
        aria-label="Carlos Ignacio Lobo, ir al inicio"
        className="shrink-0 text-ice"
      >
        <BrandMark className="size-7" />
      </a>
      <nav aria-label="Secciones">
        <ul className="flex items-center gap-x-5 text-sm font-medium whitespace-nowrap sm:gap-x-6 lg:gap-x-8">
          {sections.map((section) => (
            <li
              key={section.href}
              className={section.wide ? "hidden sm:block" : undefined}
            >
              <a
                href={section.href}
                className="inline-block py-2 text-fog underline decoration-signal-500 decoration-transparent transition-colors duration-150 hover:text-ice hover:decoration-current"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
