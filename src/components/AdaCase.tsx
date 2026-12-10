import { ada } from "@/data/projects";

import { AdaPipeline } from "./AdaPipeline";
import { ArrowLink } from "./ArrowLink";
import { TechList } from "./TechList";

export function AdaCase() {
  return (
    <section id="ada" aria-labelledby="ada-titulo" className="bg-navy-950">
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:sticky lg:top-8 lg:col-span-5 lg:self-start">
            <h2
              id="ada-titulo"
              className="text-[clamp(4.5rem,10vw,6rem)] leading-[0.8] font-black tracking-tight text-signal-500 font-stretch-expanded"
            >
              ADA
            </h2>
            <p className="mt-6 max-w-[20ch] text-2xl/8 font-medium tracking-tight sm:text-3xl/9">
              Auditoría documental automatizada con IA generativa.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid max-w-[64ch] gap-4 text-base/7 text-fog sm:text-lg/8">
              {ada.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid gap-x-10 gap-y-5 border-t border-navy-700 pt-6 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-medium text-haze">Contexto</dt>
              <dd>
                Trabajo final de graduación de la Licenciatura en Informática,
                Universidad Siglo 21, 2026.
              </dd>
              <dt className="text-sm font-medium text-haze">Roles</dt>
              <dd>
                Cliente que envía documentos por API, entrenador que opera el Re
                Control y administrador.
              </dd>
              <dt className="text-sm font-medium text-haze">Stack</dt>
              <dd>
                <TechList items={ada.stack} />
              </dd>
            </dl>

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {ada.links.map((link) => (
                <li key={link.href}>
                  <ArrowLink href={link.href}>{link.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <AdaPipeline />
      </div>
    </section>
  );
}
