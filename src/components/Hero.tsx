import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { profile } from "@/data/profile";
import { allProjects } from "@/data/projects";

import { HeroName } from "./HeroName";
import { ProjectIndex } from "./ProjectIndex";

const nameLines = ["Carlos", "Ignacio", "Lobo"];

const entries = allProjects.map(({ slug, name, year, kind, image }) => ({
  slug,
  name,
  year,
  kind,
  image,
}));

const social = [
  {
    href: profile.github,
    label: "GitHub de Carlos Ignacio Lobo",
    Icon: FaGithub,
  },
  {
    href: profile.linkedin,
    label: "LinkedIn de Carlos Ignacio Lobo",
    Icon: FaLinkedinIn,
  },
];

export function Hero() {
  return (
    <section
      aria-labelledby="nombre"
      className="wrap grid gap-y-12 pt-10 pb-16 lg:min-h-[min(calc(100svh-4.75rem),54rem)] lg:grid-cols-12 lg:gap-x-12 lg:pt-14"
    >
      <div className="flex flex-col justify-between gap-y-10 lg:col-span-7 xl:col-span-8">
        <HeroName lines={nameLines} />

        <div className="grid gap-y-5">
          <p className="max-w-[56ch] text-xl/8 text-fog">
            <span lang="en" className="font-semibold text-ice">
              {profile.greeting}
            </span>{" "}
            {profile.intro}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-lg font-medium">{profile.role}</p>
            <ul className="flex items-center gap-1">
              {social.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center text-fog transition-[color,scale] duration-150 ease-out-quint hover:text-ice active:scale-[0.97]"
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 xl:col-span-4">
        <ProjectIndex entries={entries} />
      </div>
    </section>
  );
}
