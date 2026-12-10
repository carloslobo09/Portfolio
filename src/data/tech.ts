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
  django: "Django",
  sqlalchemy: "SQLAlchemy",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  apache: "Apache",
  supabase: "Supabase",
  firestore: "Firestore",
  docker: "Docker",
  githubactions: "GitHub Actions",
  aws: "AWS",
  azure: "Azure",
  stripe: "Stripe",
  gemini: "Gemini",
  gpt: "GPT (OpenAI)",
  qwen: "Qwen",
  kimi: "Kimi",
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
    items: [
      "fastapi",
      "django",
      "sqlalchemy",
      "postgresql",
      "mysql",
      "supabase",
      "docker",
    ],
  },
  {
    title: "Nube",
    items: ["aws", "azure"],
  },
  {
    title: "Modelos de lenguaje",
    items: ["gemini", "gpt", "qwen", "kimi", "llama"],
  },
  {
    title: "Idiomas",
    items: ["english"],
  },
];
