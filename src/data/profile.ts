export type ContactChannel = {
  id: "whatsapp" | "email" | "linkedin" | "github";
  label: string;
  value: string;
  href: string;
};

export type Fact = {
  label: string;
  value: string;
};

export const profile = {
  name: "Carlos Ignacio Lobo",
  role: "Forward Deployed AI Engineer y Technical Product Owner",
  greeting: "Hello World.",
  intro:
    "Soy desarrollador de software en Salta, Argentina. Llevo la inteligencia artificial a sistemas que ya están en producción, como desarrollador y como dueño de producto.",
  github: "https://github.com/carloslobo09",
  linkedin: "https://www.linkedin.com/in/ignacio-lobo-9082201b9",
  repository: "https://github.com/carloslobo09/Portfolio",
};

export const about = [
  "Integro inteligencia artificial en sistemas que ya están en producción, y lo hago desde los dos lados: como desarrollador y como dueño de producto. Trabajo con modelos de lenguaje (LLM), Python, FastAPI y la nube (Azure y AWS), y soy Licenciado en Informática.",
  "Soy de Salta y trabajo en desarrollo de software desde 2019. Empecé haciendo sitios web, pasé a full stack, y en 2023 me metí de lleno en IA, que es donde sigo creciendo hoy.",
  "Lo que más disfruto es hacer que un modelo funcione en el mundo real, no en una demo. Eso es elegir bien el modelo, escribir prompts que otro pueda mantener, medir con datos antes de opinar y cuidar lo que cuesta.",
  "Trabajo al lado de quienes usan el sistema. Mis clientes son el equipo que opera la plataforma todos los días y quienes piden cada implementación nueva: configuro y migro cada cliente, adapto el producto a sus datos y me hago cargo de que funcione en producción, con soporte, incidentes y reportes con números.",
  "La IA también es parte de mi día a día, dentro y fuera del trabajo. Desarrollo con agentes de IA y automatizo con ellos todo lo que se repite. Yo defino el diseño, reviso lo que producen y respondo por lo que llega a producción.",
  "Trabajé en las dos nubes. En AWS mantuve servicios sobre EC2, S3, Lambda y RDS, y cuando la plataforma pasó a Azure me encargué de levantar todos los proyectos en las máquinas nuevas y dejarlos funcionando igual que antes.",
  "Además me toca la parte menos técnica: ordenar prioridades, planificar con el equipo, hablar con negocio e infraestructura, y enseñar. Capacité a usuarios y a otros desarrolladores, sobre todo en cómo trabajar con agentes de IA.",
  "Me gusta conversar sobre cómo llevar la IA a problemas concretos. Si estás en algo así, escribime.",
];

export const facts: Fact[] = [
  {
    label: "Rol actual",
    value: "AI Technical Product Owner y Software Developer",
  },
  { label: "Ubicación", value: "Salta, Argentina. Trabajo en remoto." },
  {
    label: "Título",
    value: "Licenciado en Informática",
  },
  { label: "En desarrollo", value: "Desde 2019" },
];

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
    value: "in/ignacio-lobo-9082201b9",
    href: profile.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    value: "carloslobo09",
    href: profile.github,
  },
];
