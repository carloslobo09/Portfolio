const sections = [
  { href: "#ada", label: "Proyectos" },
  { href: "#trayectoria", label: "Trayectoria" },
  { href: "#stack", label: "Stack" },
  { href: "#contacto", label: "Contacto" },
];

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <rect x="0" y="1" width="7" height="7" className="fill-signal-500" />
      <rect x="9" y="1" width="19" height="7" fill="currentColor" />
      <rect x="0" y="10.5" width="4" height="7" className="fill-signal-500" />
      <rect x="6" y="10.5" width="22" height="7" fill="currentColor" />
      <rect x="0" y="20" width="7" height="7" className="fill-signal-500" />
      <rect x="9" y="20" width="19" height="7" fill="currentColor" />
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
        <ul className="flex items-center gap-x-5 text-sm font-medium sm:gap-x-8">
          {sections.map((section) => (
            <li key={section.href}>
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
