import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { FadeIn } from "@/components/FadeIn";

const profiles = [
  {
    label: "GitHub",
    href: "https://github.com/carloslobo09",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlos-lobo-9082201b9",
    Icon: FaLinkedin,
  },
];

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-slate-950 px-6 text-center text-slate-100">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Carlos Ignacio Lobo
      </h1>
      <p className="text-lg text-slate-400">Desarrollador de software</p>
      <FadeIn delay={0.2}>
        <ul className="flex gap-6">
          {profiles.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="text-slate-400 transition-colors hover:text-slate-100"
              >
                <Icon className="size-7" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>
    </main>
  );
}
