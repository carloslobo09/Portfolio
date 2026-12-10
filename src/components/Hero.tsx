import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { profile } from "@/data/profile";
import { allProjects } from "@/data/projects";

import { Lockup, type LockupLine } from "./Lockup";
import { ProjectIndex } from "./ProjectIndex";

const nameLines: LockupLine[] = [
  { text: "Carlos", stretch: 79, track: 0.00156, inset: 0.0357 },
  { text: "Ignacio", stretch: 74.5, track: 0.00074, inset: 0.0501 },
  { text: "Lobo", stretch: 124.75, track: 0.00185, inset: 0.0734 },
];

const entries = allProjects.map(({ slug, name, year, kind, image }) => ({
  slug,
  name,
  year,
  kind,
  image,
}));

export function Hero() {
  return (
    <section
      aria-labelledby="nombre"
      className="wrap grid gap-y-10 pt-8 pb-16 lg:grid-cols-12 lg:gap-x-12 lg:pt-12 lg:pb-20"
    >
      <h1 id="nombre" className="lockup lg:col-span-7 lg:row-start-1">
        <Lockup lines={nameLines} em={3.504} animated initials />
      </h1>

      <p className="max-w-[58ch] text-xl/8 text-fog lg:col-span-7 lg:row-start-2">
        <span lang="en" className="font-semibold text-ice">
          {profile.greeting}
        </span>{" "}
        {profile.intro}
      </p>

      <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 xl:row-span-1">
        <ProjectIndex entries={entries} />
      </div>

      <div className="flex items-center justify-between gap-6 lg:col-span-5 lg:col-start-8 lg:row-start-3 xl:row-start-2 xl:items-start">
        <p className="text-lg/8 font-medium">{profile.role}</p>
        <ul className="-mr-3 flex items-center gap-1 xl:-mt-1.5">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Carlos Ignacio Lobo"
              className="grid size-11 place-items-center text-fog transition-[color,scale] duration-150 ease-out-quint hover:text-ice active:scale-[0.97]"
            >
              <FaGithub aria-hidden className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn de Carlos Ignacio Lobo"
              className="grid size-11 place-items-center text-fog transition-[color,scale] duration-150 ease-out-quint hover:text-ice active:scale-[0.97]"
            >
              <FaLinkedinIn aria-hidden className="size-5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
