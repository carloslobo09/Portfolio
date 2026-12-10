import { LuArrowUpRight } from "react-icons/lu";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function ArrowLink({ href, children }: ArrowLinkProps) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group inline-flex items-center gap-1.5 font-medium text-signal-300 underline decoration-signal-500/60 transition-colors duration-150 hover:decoration-signal-300"
    >
      {children}
      <LuArrowUpRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
