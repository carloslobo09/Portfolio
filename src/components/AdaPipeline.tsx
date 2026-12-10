"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuRotateCcw, LuUser, LuX } from "react-icons/lu";

type Field = {
  key: string;
  label: string;
  value: string;
};

type Sample = {
  id: string;
  label: string;
  fields: Field[];
  reference: string;
  results: boolean[];
  reason: string;
};

const rules = [
  "Campos obligatorios completos",
  "Número con formato válido",
  "Documento vigente",
  "Número igual al dato de referencia",
];

function buildFields(expiry: string): Field[] {
  return [
    { key: "apellido", label: "Apellido", value: "MUESTRA" },
    { key: "nombre", label: "Nombre", value: "ANA" },
    { key: "numero", label: "Número", value: "99.999.999" },
    { key: "nacimiento", label: "Nacimiento", value: "14/03/1995" },
    { key: "vencimiento", label: "Vencimiento", value: expiry },
  ];
}

const samples: Sample[] = [
  {
    id: "vigente",
    label: "Vigente",
    fields: buildFields("02/08/2031"),
    reference: "99.999.999",
    results: [true, true, true, true],
    reason: "Se cumplen todas las reglas.",
  },
  {
    id: "vencido",
    label: "Vencido",
    fields: buildFields("19/02/2024"),
    reference: "99.999.999",
    results: [true, true, false, true],
    reason: "El documento venció el 19/02/2024.",
  },
  {
    id: "distinto",
    label: "Dato distinto",
    fields: buildFields("02/08/2031"),
    reference: "99.999.989",
    results: [true, true, true, false],
    reason:
      "El número extraído no coincide con el dato que envió el integrador.",
  },
];

const fieldCount = 5;
const total = fieldCount + rules.length + 1;
const delays = [420, 110, 110, 110, 110, 380, 300, 300, 300, 420];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function StepHeading({
  step,
  title,
  note,
  progress,
}: {
  step: number;
  title: string;
  note: string;
  progress: number;
}) {
  return (
    <div>
      <div className="h-px overflow-hidden bg-navy-700">
        <div
          className="h-full origin-left bg-signal-400 transition-transform duration-300 ease-out-quint"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <h3 className="mt-4 flex items-baseline gap-2.5 text-lg font-semibold tracking-tight">
        <span className="text-sm text-signal-400 tabular-nums">{step}</span>
        {title}
      </h3>
      <p className="text-sm text-haze">{note}</p>
    </div>
  );
}

export function AdaPipeline() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [tick, setTick] = useState(total);
  const rootRef = useRef<HTMLElement>(null);
  const started = useRef(false);

  const sample = samples[sampleIndex];
  const approved = sample.results.every(Boolean);
  const shownFields = Math.min(tick, fieldCount);
  const resolvedRules = Math.max(0, Math.min(tick - fieldCount, rules.length));
  const decided = tick >= total;

  function play(index: number) {
    started.current = true;
    setSampleIndex(index);
    setTick(prefersReducedMotion() ? total : 0);
  }

  useEffect(() => {
    if (tick >= total) return;
    const id = window.setTimeout(
      () => setTick((value) => value + 1),
      delays[tick],
    );
    return () => window.clearTimeout(id);
  }, [tick]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (started.current) return;
        started.current = true;
        setTick(0);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={rootRef}
      aria-label="Simulación del flujo de ADA"
      className="mt-14 lg:mt-20"
    >
      <div className="rounded-md border border-navy-700 bg-navy-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-700 px-5 py-4 sm:px-7">
          <div
            role="group"
            aria-label="Documento de muestra"
            className="inline-flex rounded-full border border-navy-600 p-1"
          >
            {samples.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === sampleIndex}
                onClick={() => play(index)}
                className={`min-h-10 rounded-full px-4 text-sm font-medium transition-[background-color,color,scale] duration-150 ease-out-quint active:scale-[0.97] ${
                  index === sampleIndex
                    ? "bg-ice text-navy-950"
                    : "text-fog hover:text-ice"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => play(sampleIndex)}
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-signal-300 transition-[color,scale] duration-150 ease-out-quint hover:text-ice active:scale-[0.97]"
          >
            <LuRotateCcw aria-hidden className="size-4" />
            Procesar de nuevo
          </button>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-b-md bg-navy-700 md:grid-cols-2 xl:grid-cols-4">
          <li className="@container flex flex-col gap-5 bg-navy-900 p-5 sm:p-7">
            <StepHeading
              step={1}
              title="Documento"
              note="Llega desde el integrador"
              progress={1}
            />
            <div className="rounded-md bg-ice p-4 text-navy-950 shadow-[0_18px_36px_-20px_rgb(0_4_13/0.9)]">
              <div className="flex items-center justify-between gap-3 border-b border-navy-950/15 pb-2 text-[0.6875rem] font-bold tracking-[0.06em] uppercase">
                <span>Documento de muestra</span>
                <span className="text-navy-600">Ficticio</span>
              </div>
              <div className="mt-3 grid grid-cols-[4rem_1fr] gap-3.5">
                <div className="grid aspect-4/5 place-items-center self-start rounded-sm bg-navy-600/15 text-navy-600">
                  <LuUser aria-hidden className="size-8" />
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
                  {sample.fields.map((field) => (
                    <div
                      key={field.key}
                      className={
                        field.key === "numero" ? "col-span-2" : undefined
                      }
                    >
                      <dt className="text-[0.6875rem] leading-4 font-medium text-navy-600">
                        {field.label}
                      </dt>
                      <dd className="text-sm leading-5 font-bold tabular-nums">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className="text-sm text-fog">
              Dato de referencia del integrador
              <span className="block font-mono text-ice tabular-nums">
                numero: {sample.reference}
              </span>
            </p>
          </li>

          <li className="@container flex flex-col gap-5 bg-navy-900 p-5 sm:p-7">
            <StepHeading
              step={2}
              title="Extracción"
              note="Modelo de lenguaje"
              progress={shownFields / fieldCount}
            />
            <dl className="grid gap-2.5 font-mono text-sm">
              {sample.fields.map((field, index) => (
                <div
                  key={field.key}
                  className="grid grid-cols-[7.5rem_1fr] gap-2"
                >
                  <dt className="text-haze">{field.key}</dt>
                  <dd
                    className={`tabular-nums transition-[opacity,translate] duration-200 ease-out-quint ${
                      index < shownFields
                        ? "translate-y-0 opacity-100"
                        : "translate-y-1 opacity-0"
                    }`}
                  >
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </li>

          <li className="@container flex flex-col gap-5 bg-navy-900 p-5 sm:p-7">
            <StepHeading
              step={3}
              title="Validación"
              note="Reglas determinísticas"
              progress={resolvedRules / rules.length}
            />
            <ul className="grid gap-3 text-sm">
              {rules.map((rule, index) => {
                const resolved = index < resolvedRules;
                const passed = sample.results[index];

                return (
                  <li
                    key={rule}
                    className={`flex items-start gap-3 transition-colors duration-200 ${
                      resolved ? "text-ice" : "text-haze"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                        !resolved
                          ? "border-navy-500"
                          : passed
                            ? "border-ok bg-ok text-navy-950"
                            : "border-no bg-no text-navy-950"
                      }`}
                    >
                      {resolved &&
                        (passed ? (
                          <LuCheck aria-hidden className="size-3.5" />
                        ) : (
                          <LuX aria-hidden className="size-3.5" />
                        ))}
                    </span>
                    <span>
                      {rule}
                      {resolved && (
                        <span className="sr-only">
                          {passed ? ": se cumple" : ": no se cumple"}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>

          <li className="@container flex flex-col gap-5 bg-navy-900 p-5 sm:p-7">
            <StepHeading
              step={4}
              title="Decisión"
              note="Automática y trazable"
              progress={decided ? 1 : 0}
            />
            <div aria-live="polite" className="min-h-28">
              {decided ? (
                <div key={sample.id} className="origin-left animate-stamp">
                  <p
                    className={`text-[min(2.25rem,11.5cqw)] leading-none font-black tracking-tight uppercase font-stretch-expanded ${
                      approved ? "text-ok" : "text-no"
                    }`}
                  >
                    {approved ? "Aprobado" : "Rechazado"}
                  </p>
                  <p className="mt-3 text-sm text-fog">{sample.reason}</p>
                </div>
              ) : (
                <p className="text-sm text-haze">Procesando el documento</p>
              )}
            </div>
            <p className="border-t border-navy-700 pt-4 text-sm text-fog">
              <span className="font-semibold text-ice">Re Control.</span> El
              caso queda disponible para que una persona supervise la decisión.
            </p>
          </li>
        </ol>
      </div>
      <figcaption className="mt-4 max-w-[70ch] text-sm text-haze">
        Simulación con datos ficticios: muestra cómo decide ADA, no ejecuta el
        sistema real. Las reglas y los valores son de ejemplo.
      </figcaption>
    </figure>
  );
}
