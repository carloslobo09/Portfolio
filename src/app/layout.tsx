import type { Metadata, Viewport } from "next";
import { Doto, Host_Grotesk, Space_Mono, Unbounded } from "next/font/google";

import { ParticleField } from "@/components/particles/ParticleField";
import { asset } from "@/lib/asset";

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

const title = "Carlos Ignacio Lobo | Desarrollador de software";

// Origen publico del sitio. Lo entrega el workflow de deploy; en local las
// etiquetas para compartir apuntan al servidor de desarrollo. La ruta base va
// aparte porque Next ya la antepone a la imagen para compartir.
const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000";
const home = asset("/");

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  alternates: {
    canonical: home,
  },
  openGraph: {
    title,
    description,
    url: home,
    siteName: "Carlos Ignacio Lobo",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
