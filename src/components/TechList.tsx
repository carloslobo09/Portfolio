import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { LuBrainCircuit, LuDatabase, LuLanguages } from "react-icons/lu";
import {
  SiApache,
  SiBootstrap,
  SiCss,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGithubactions,
  SiGooglegemini,
  SiHtml5,
  SiMoonshotai,
  SiJavascript,
  SiNextdotjs,
  SiNpm,
  SiPhp,
  SiPostgresql,
  SiPwa,
  SiPython,
  SiQwen,
  SiReact,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandMysql, TbBrandOpenai } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";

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
  django: SiDjango,
  sqlalchemy: LuDatabase,
  mysql: TbBrandMysql,
  postgresql: SiPostgresql,
  apache: SiApache,
  supabase: SiSupabase,
  firestore: SiFirebase,
  docker: SiDocker,
  githubactions: SiGithubactions,
  aws: FaAws,
  azure: VscAzure,
  stripe: SiStripe,
  gemini: SiGooglegemini,
  gpt: TbBrandOpenai,
  qwen: SiQwen,
  kimi: SiMoonshotai,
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
