export const tech = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  python: "Python",
  php: "PHP",
  react: "React",
  nextjs: "Next.js",
  tailwind: "Tailwind CSS",
  html: "HTML",
  css: "CSS",
  bootstrap: "Bootstrap",
  vite: "Vite",
  pwa: "PWA",
  npm: "npm",
  fastapi: "FastAPI",
  sqlalchemy: "SQLAlchemy",
  mysql: "MySQL",
  apache: "Apache",
  supabase: "Supabase",
  firestore: "Firestore",
  docker: "Docker",
  gemini: "Gemini",
  llama: "Llama en Groq",
  english: "Inglés técnico",
} as const;

export type TechId = keyof typeof tech;

export type StackGroup = {
  title: string;
  items: TechId[];
};

export const stackGroups: StackGroup[] = [
  {
    title: "Lenguajes",
    items: ["typescript", "javascript", "python", "php"],
  },
  {
    title: "Frontend",
    items: ["react", "nextjs", "tailwind", "html", "css", "bootstrap"],
  },
  {
    title: "Backend y datos",
    items: ["fastapi", "sqlalchemy", "mysql", "supabase", "docker"],
  },
  {
    title: "IA generativa",
    items: ["gemini", "llama"],
  },
  {
    title: "Idiomas",
    items: ["english"],
  },
];
