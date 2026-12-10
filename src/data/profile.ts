export type ContactChannel = {
  id: "whatsapp" | "email" | "linkedin" | "github";
  label: string;
  value: string;
  href: string;
};

export const profile = {
  name: "Carlos Ignacio Lobo",
  role: "Desarrollador de software",
  greeting: "Hello World.",
  intro:
    "Soy desarrollador de software en Salta, Argentina. Empecé en 2018 con sistemas de gestión en PHP y MySQL para instituciones de la provincia, y hoy construyo aplicaciones web con React, TypeScript y Python que usan IA generativa.",
  github: "https://github.com/carloslobo09",
  linkedin: "https://www.linkedin.com/in/carlos-lobo-9082201b9",
  repository: "https://github.com/carloslobo09/Portfolio",
};

export const contactChannels: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+54 3878 628115",
    href: "https://wa.me/5493878628115",
  },
  {
    id: "email",
    label: "Correo",
    value: "charls_0997@hotmail.com",
    href: "mailto:charls_0997@hotmail.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "in/carlos-lobo-9082201b9",
    href: profile.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    value: "carloslobo09",
    href: profile.github,
  },
];
