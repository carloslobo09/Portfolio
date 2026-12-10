import { profile } from "@/data/profile";

import { BrandMark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-700/70">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm text-fog">
        <p className="flex items-center gap-3">
          <BrandMark className="size-5 shrink-0 text-ice" />
          Diseñado y desarrollado por {profile.name}, 2026.
        </p>
        <ul className="flex gap-x-6">
          <li>
            <a
              href={profile.repository}
              target="_blank"
              rel="noreferrer"
              className="underline transition-colors duration-150 hover:text-ice"
            >
              Código de este sitio
            </a>
          </li>
          <li>
            <a
              href="#contenido"
              className="underline transition-colors duration-150 hover:text-ice"
            >
              Volver arriba
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
