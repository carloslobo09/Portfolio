import type { IconType } from "react-icons";
import { LuBrainCircuit, LuDatabase, LuLanguages } from "react-icons/lu";
import {
  SiApache,
  SiBootstrap,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNpm,
  SiPhp,
  SiPwa,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandMysql } from "react-icons/tb";

import { tech, type TechId } from "@/data/tech";

const icons: Record<TechId, IconType> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  php: SiPhp,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,
  bootstrap: SiBootstrap,
  vite: SiVite,
  pwa: SiPwa,
  npm: SiNpm,
  fastapi: SiFastapi,
  sqlalchemy: LuDatabase,
  mysql: TbBrandMysql,
  apache: SiApache,
  supabase: SiSupabase,
  firestore: SiFirebase,
  docker: SiDocker,
  gemini: SiGooglegemini,
  llama: LuBrainCircuit,
  english: LuLanguages,
};

type TechListProps = {
  items: TechId[];
  size?: "sm" | "lg";
};

export function TechList({ items, size = "sm" }: TechListProps) {
  const large = size === "lg";

  return (
    <ul
      className={
        large
          ? "flex flex-wrap gap-x-8 gap-y-4"
          : "flex flex-wrap gap-x-5 gap-y-2"
      }
    >
      {items.map((id) => {
        const Icon = icons[id];

        return (
          <li
            key={id}
            className={
              large
                ? "flex items-center gap-3 text-xl font-medium tracking-tight sm:text-2xl"
                : "flex items-center gap-2 text-sm text-fog"
            }
          >
            <Icon
              aria-hidden
              className={
                large
                  ? "size-6 shrink-0 text-signal-400"
                  : "size-4 shrink-0 text-signal-400"
              }
            />
            {tech[id]}
          </li>
        );
      })}
    </ul>
  );
}
