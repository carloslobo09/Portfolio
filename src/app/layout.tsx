import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const description =
  "Portfolio de Carlos Ignacio Lobo, desarrollador de software en Salta, Argentina. Proyectos con React, TypeScript, Python e IA generativa.";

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
  themeColor: "#0f1d3a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={archivo.variable}>
      <body>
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
