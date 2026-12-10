import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuArrowUpRight, LuMail } from "react-icons/lu";

import { contactChannels, type ContactChannel } from "@/data/profile";

import { Lockup, type LockupLine } from "./Lockup";

const mottoLines: LockupLine[] = [
  { text: "There are", stretch: 119, track: 0.00083, inset: 0.0223 },
  { text: "no limits to", stretch: 100.25, track: 0.0001, inset: 0.0734 },
  { text: "learning.", stretch: 124.75, track: 0.00139, inset: 0.0734 },
];

const icons: Record<ContactChannel["id"], IconType> = {
  whatsapp: FaWhatsapp,
  email: LuMail,
  linkedin: FaLinkedinIn,
  github: FaGithub,
};

export function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="on-signal bg-signal-500 text-navy-950"
    >
      <div className="wrap py-20 lg:py-28">
        <p lang="en" className="lockup max-w-248">
          <Lockup lines={mottoLines} em={7.052} />
        </p>

        <div className="mt-16 grid gap-y-8 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <h2
              id="contacto-titulo"
              className="text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-extrabold tracking-tight font-stretch-expanded"
            >
              Contacto
            </h2>
            <p className="mt-5 max-w-[32ch] text-lg/7 font-medium">
              Escribime por el canal que te quede más cómodo.
            </p>
          </div>

          <ul className="border-b border-navy-950/30 lg:col-span-8">
            {contactChannels.map((channel) => {
              const Icon = icons[channel.id];
              const external = channel.href.startsWith("http");

              return (
                <li key={channel.id} className="border-t border-navy-950/30">
                  <a
                    href={channel.href}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-4 py-5 sm:grid-cols-[1.5rem_7rem_1fr_auto] sm:gap-x-6"
                  >
                    <Icon aria-hidden className="size-5" />
                    <span className="font-semibold max-sm:col-start-2">
                      {channel.label}
                    </span>{" "}
                    <span className="min-w-0 text-xl font-bold tracking-tight wrap-anywhere transition-transform duration-200 ease-out-quint group-hover:translate-x-1.5 max-sm:col-span-2 max-sm:col-start-2 max-sm:row-start-2 sm:text-3xl">
                      {channel.value}
                    </span>
                    <LuArrowUpRight
                      aria-hidden
                      className="size-6 transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-sm:col-start-3 max-sm:row-start-1"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
