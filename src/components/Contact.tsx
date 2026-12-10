import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuArrowUpRight, LuMail } from "react-icons/lu";

import { contactChannels, type ContactChannel } from "@/data/profile";

const mottoLines = ["There are", "no limits", "to learning."];

const icons: Record<ContactChannel["id"], IconType> = {
  whatsapp: FaWhatsapp,
  email: LuMail,
  linkedin: FaLinkedinIn,
  github: FaGithub,
};

// Lemniscata con la misma forma que el infinito de particulas.
function lemniscate() {
  const steps = 96;
  let path = "";
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const scale = 1 + Math.sin(t) ** 2;
    const x = (100 * Math.cos(t)) / scale;
    const y = (-115 * Math.sin(t) * Math.cos(t)) / scale;
    path += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${path}Z`;
}

const infinityPath = lemniscate();

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="wrap py-20 lg:py-28"
    >
      <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-12">
        <p
          lang="en"
          className="font-display text-[clamp(2rem,5.2vw,4.75rem)] leading-[1.04] font-black uppercase lg:col-span-7"
        >
          {mottoLines.map((line, index) => (
            <span
              key={line}
              className={index === 1 ? "block text-signal-400" : "block"}
            >
              {line}{" "}
            </span>
          ))}
        </p>

        <div
          data-particles="infinity"
          aria-hidden
          className="aspect-208/92 w-full max-lg:order-first lg:col-span-5"
        >
          <svg
            viewBox="-104 -46 208 92"
            fill="none"
            className="particle-fallback size-full"
          >
            <path
              d={infinityPath}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="0.1 4.6"
              className="stroke-signal-400"
            />
          </svg>
        </div>
      </div>

      <div className="mt-20 grid gap-y-8 lg:mt-28 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-4">
          <h2
            id="contacto-titulo"
            className="title-dot text-[clamp(2.5rem,5vw,4.5rem)]"
          >
            Contacto
          </h2>
          <p className="mt-5 max-w-[32ch] text-lg/7 text-fog">
            Escribime por el canal que te quede más cómodo.
          </p>
        </div>

        <ul className="border-b border-navy-600/70 lg:col-span-8">
          {contactChannels.map((channel) => {
            const Icon = icons[channel.id];
            const external = channel.href.startsWith("http");

            return (
              <li key={channel.id} className="border-t border-navy-600/70">
                <a
                  href={channel.href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-4 py-5 sm:grid-cols-[1.5rem_7rem_1fr_auto] sm:gap-x-6"
                >
                  <Icon aria-hidden className="size-5 text-signal-400" />
                  <span className="text-fog max-sm:col-start-2">
                    {channel.label}
                  </span>{" "}
                  <span className="min-w-0 text-xl font-semibold tracking-tight wrap-anywhere transition-transform duration-200 ease-out-quint group-hover:translate-x-1.5 max-sm:col-span-2 max-sm:col-start-2 max-sm:row-start-2 sm:text-3xl">
                    {channel.value}
                  </span>
                  <LuArrowUpRight
                    aria-hidden
                    className="size-6 text-haze transition-[color,translate] duration-200 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-300 max-sm:col-start-3 max-sm:row-start-1"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
