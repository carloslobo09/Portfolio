import type { StaticImageData } from "next/image";

import alstocke from "@/assets/projects/alstocke.webp";
import controlTransito from "@/assets/projects/control-transito.webp";
import farmaciaMorillo from "@/assets/projects/farmacia-morillo.webp";
import institutoCea from "@/assets/projects/instituto-cea.webp";
import jothtiDesign from "@/assets/projects/jothti-design.webp";
import supermercadoOkami from "@/assets/projects/supermercado-okami.webp";

import type { TechId } from "./tech";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  year: number;
  kind: string;
  summary: string[];
  highlights?: { title: string; text: string }[];
  stack: TechId[];
  links: ProjectLink[];
  // Aclaracion que acompana o reemplaza a los enlaces (repositorio privado).
  note?: string;
  image?: StaticImageData;
  imageAlt?: string;
  demo?: string;
  // Rotulo del boton del video. Por defecto es "Ver demo".
  demoLabel?: string;
};

export const ada: Project = {
  slug: "ada",
  name: "ADA",
  year: 2026,
  kind: "Auditoría documental con IA generativa",
  summary: [
    "ADA recibe documentos desde sistemas integradores, extrae los campos relevantes con un modelo de lenguaje, los valida contra reglas determinísticas y datos de referencia, y emite una decisión automática (aprobado o rechazado) con la trazabilidad completa para auditoría.",
    "Después, un proceso de Re Control humano supervisa la calidad sobre los casos ya emitidos. El caso de demostración es el DNI argentino, pero la configuración de tipos documentales, prompts y reglas sirve para cualquier documento.",
  ],
  stack: [
    "python",
    "fastapi",
    "sqlalchemy",
    "gemini",
    "react",
    "typescript",
    "tailwind",
    "docker",
  ],
  links: [
    {
      label: "Repositorio en GitHub",
      href: "https://github.com/carloslobo09/ada",
    },
    {
      label: "Video demostrativo",
      href: "https://drive.google.com/file/d/1UpkzVRuZ4Je2BD8jg94NzOXR8nWdNj82/view?usp=sharing",
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "alstocke",
    name: "Alstocke",
    year: 2026,
    kind: "SaaS de gestión para comercios",
    summary: [
      "Una plataforma para que un comercio lleve en un solo lugar sus productos, categorías, stock, compras, proveedores, ventas y clientes. Todo está conectado: una venta descuenta el stock, una compra recibida lo suma, y el panel muestra las ventas del día y del mes, los últimos siete días y los productos con stock bajo.",
      "El frontend es React con TypeScript y el backend es una API en Django REST Framework con JWT, sobre PostgreSQL. Cada tienda usa los colores de su marca y elige un plan con sus límites; la integración con Stripe (checkout y webhooks) ya está en el backend.",
      "Todavía no se lanzó, por eso el repositorio es privado. El video es una preview del producto, con datos de ejemplo.",
    ],
    highlights: [
      {
        title: "Multi-tenant",
        text: "Cada tienda ve solo sus datos, y con el plan Empresa una cuenta maneja varias sucursales.",
      },
      {
        title: "Roles",
        text: "Cada rol define qué pantallas ve una persona y si puede crear, editar o eliminar en cada una.",
      },
      {
        title: "Pruebas",
        text: "Pruebas automatizadas con pytest en el backend y con Vitest en el frontend. GitHub Actions compila y chequea cada cambio.",
      },
    ],
    stack: [
      "python",
      "django",
      "postgresql",
      "react",
      "typescript",
      "vite",
      "tailwind",
      "stripe",
      "docker",
      "githubactions",
    ],
    links: [],
    note: "Repositorio privado: el producto todavía no se lanzó.",
    image: alstocke,
    imageAlt:
      'Carátula de la presentación de Alstocke: el logo, el lema "Todo tu negocio, en un solo lugar" y la mascota del producto, una pila de cajas.',
    demo: "/media/demos/alstocke.mp4",
    demoLabel: "Ver preview",
  },
  {
    slug: "gym-coach",
    name: "Gym Coach",
    year: 2026,
    kind: "PWA de comida y rutina con IA",
    summary: [
      "Aplicación personal, instalable en el celular, para llevar el control de la comida y de la rutina de gimnasio con consejos de un modelo de lenguaje. Los datos, el inicio de sesión y el proxy hacia la IA corren en Supabase.",
    ],
    highlights: [
      {
        title: "Comida",
        text: "Se escribe lo que se comió en lenguaje natural y la IA estima calorías y proteína.",
      },
      {
        title: "Rutina",
        text: "Arma combos reutilizables según el equipo disponible, el objetivo y el historial.",
      },
      {
        title: "Progreso",
        text: "Registra el peso levantado, los días entrenados y la proteína promedio.",
      },
    ],
    stack: ["react", "javascript", "vite", "pwa", "supabase", "llama"],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/personal_trainer",
      },
    ],
  },
  {
    slug: "jothti-design",
    name: "Jothti Design",
    year: 2021,
    kind: "Tienda en React",
    summary: [
      "Mi primera aplicación en React, hecha como proyecto final del curso de CoderHouse. Es una tienda de indumentaria y accesorios deportivos, con contacto para pedir diseños personalizados, pensada para una empresa en la que trabajé como diseñador gráfico.",
    ],
    stack: [
      "react",
      "javascript",
      "html",
      "css",
      "bootstrap",
      "npm",
      "firestore",
    ],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/JothtiDesign-Lobo",
      },
    ],
    image: jothtiDesign,
    imageAlt:
      "Portada de la tienda Jothti Diseños con el saludo de bienvenida y cuatro productos deportivos.",
    demo: "/media/demos/jothti-design.mp4",
  },
  {
    slug: "supermercado-okami",
    name: "Supermercado Ōkami",
    year: 2021,
    kind: "E-commerce en JavaScript",
    summary: [
      "Un e-commerce imaginado como un supermercado oriental. Lo hice en febrero de 2021, durante el curso de CoderHouse, y fue la primera vez que usé JavaScript para casi todo el desarrollo de una aplicación web.",
    ],
    stack: ["javascript", "html", "css", "bootstrap"],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/SupermarketOkami",
      },
    ],
    image: supermercadoOkami,
    imageAlt:
      "Listado de productos del Supermercado Ōkami con precio y botón de compra.",
    demo: "/media/demos/supermercado-okami.mp4",
  },
  {
    slug: "farmacia-morillo",
    name: "Farmacia Hospital Morillo",
    year: 2020,
    kind: "Control de stock",
    summary: [
      "Aplicación de control de stock para la farmacia del hospital de Morillo. Lleva el registro exacto de los insumos y automatiza el cálculo mensual de lo que hace falta según el criterio profesional.",
      "Corre en un servidor local con Apache y MySQL. La hice en julio de 2020, durante un contrato temporal.",
    ],
    stack: ["php", "mysql", "apache", "javascript", "html", "css", "bootstrap"],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/Farmacia-Morillo",
      },
    ],
    image: farmaciaMorillo,
    imageAlt:
      "Lista de insumos de la farmacia con stock inicial, unidades entregadas y stock final.",
    demo: "/media/demos/farmacia-morillo.mp4",
  },
  {
    slug: "control-transito",
    name: "Control de tránsito municipal",
    year: 2020,
    kind: "Registro de ingresos y egresos",
    summary: [
      "Hecho al comienzo de la pandemia de COVID-19 para Coronel Juan Solá: registra el ingreso y el egreso de personas con sus vehículos en el control de tránsito municipal.",
    ],
    stack: ["php", "mysql", "javascript", "html", "css", "bootstrap"],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/CDTM",
      },
    ],
    image: controlTransito,
    imageAlt:
      "Formulario de registro de transeúntes con datos personales, origen, destino y vehículo.",
    demo: "/media/demos/control-transito.mp4",
  },
  {
    slug: "instituto-cea",
    name: "Instituto C.E.A.",
    year: 2019,
    kind: "Gestión de alumnos y aranceles",
    summary: [
      "Aplicación local para gestionar profesores, cursos, alumnos y aranceles. Fue mi proyecto final de la carrera de Analista en Sistemas, a fines de 2019, y el primero que desarrollé completo.",
      "Lo empecé con dos compañeros y lo terminé solo, recortando el alcance para llegar a la entrega.",
    ],
    stack: ["php", "mysql", "javascript", "html", "css", "bootstrap"],
    links: [
      {
        label: "Repositorio en GitHub",
        href: "https://github.com/carloslobo09/CEA",
      },
    ],
    image: institutoCea,
    imageAlt: "Pantalla de inicio de sesión del sistema del Instituto C.E.A.",
    demo: "/media/demos/instituto-cea.mp4",
  },
];

export const allProjects: Project[] = [ada, ...projects];
