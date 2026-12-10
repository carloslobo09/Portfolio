import type { Metadata, Viewport } from "next";
import { Doto, Host_Grotesk, Space_Mono, Unbounded } from "next/font/google";

import { ParticleField } from "@/components/particles/ParticleField";

import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const doto = Doto({
  subsets: ["latin"],
  axes: ["ROND"],
  variable: "--font-doto",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-space-mono",
  display: "swap",
});

const description =
  "Portfolio de Carlos Ignacio Lobo, desarrollador de software en Salta, Argentina. Integra inteligencia artificial en sistemas en producción con Python, FastAPI, React y modelos de lenguaje.";

export const metadata: Metadata = {
  title: "Carlos Ignacio Lobo | Desarrollador de software",
  description,
  openGraph: {
    title: "Carlos Ignacio Lobo | Desarrollador de software",
    description,
    type: "website",
    locale: "es_AR",
  },
};

export const viewport: Viewport = {
  themeColor: "#040b1e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${hostGrotesk.variable} ${unbounded.variable} ${doto.variable} ${spaceMono.variable}`}
    >
      <body>
        <ParticleField />
        <a
          href="#contenido"
          className="sr-only z-50 rounded-sm bg-ice px-4 py-2 font-semibold text-navy-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
