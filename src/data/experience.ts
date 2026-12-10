/*
 * period es el rango corto que se muestra en grande; dates es el rango con
 * meses. Si solo se conoce el ano, dates se omite.
 */
export type Entry = {
  period: string;
  dates?: string;
  title: string;
  // En Experiencia no se nombra al empleador: place solo se usa en Educacion.
  place?: string;
  notes?: string[];
  detail?: string;
};

export const jobs: Entry[] = [
  {
    period: "2025-hoy",
    dates: "abr. 2025 a hoy",
    title: "AI Technical Product Owner y Software Developer",
    notes: ["Jornada completa", "Remoto"],
    detail:
      "Me hice cargo del producto tras la transición a la nueva estructura. Llevo el roadmap y lo priorizo junto al negocio y los clientes. Lidero y capacito al equipo técnico que cuida la calidad y la escala del sistema. Con ellos exploro usos nuevos de la IA y los llevo al producto. Además implemento cada cliente nuevo de punta a punta: configuración, migración de datos, soporte e incidentes en producción.",
  },
  {
    period: "2023-2025",
    dates: "dic. 2023 a abr. 2025",
    title: "AI Software Developer",
    notes: ["Jornada completa", "Remoto"],
    detail:
      "Como parte de un equipo especializado en la integración de soluciones de inteligencia artificial, participé en el desarrollo de un sistema para el análisis automatizado de documentos. Mi rol abarcó frontend y backend, con foco en las integraciones con modelos de IA para extraer y validar información.",
  },
  {
    period: "2023-2025",
    dates: "nov. 2023 a ene. 2025",
    title: "Desarrollador backend",
    notes: ["Jornada completa", "Remoto"],
    detail:
      "Participé en el desarrollo y el mantenimiento de una aplicación móvil institucional para gestionar formularios personalizados, lanzada como nuevo producto de la empresa. Colaboré en la evolución de sus funciones, la optimización de la base de datos y la integración con servicios internos.",
  },
  {
    period: "2022-2023",
    dates: "abr. 2022 a dic. 2023",
    title: "Full Stack Developer",
    notes: ["Jornada completa"],
    detail:
      "Empecé en el mantenimiento y la mejora de la plataforma interna de documentación, con integraciones internas y resolución de incidencias técnicas. Con el tiempo asumí más responsabilidad: lideré iniciativas técnicas, coordiné tareas de soporte y trabajé con distintos equipos para asegurar la calidad y la estabilidad del sistema.",
  },
  {
    period: "2021-2022",
    dates: "nov. 2021 a abr. 2022",
    title: "Full Stack Developer",
    notes: ["Jornada completa"],
    detail:
      "Desarrollé módulos CRUD y optimicé consultas en MySQL. Trabajé sobre Ubuntu Linux para despliegues y automatizaciones con bash. También participé en un proyecto de I+D: el prototipo de un sistema de validación con Raspberry Pi y lector NFC/RFID, integrando su SDK para leer y escribir tarjetas y registrar eventos.",
  },
  {
    period: "2020",
    dates: "mar. a oct. 2020",
    title: "Desarrollador web",
    notes: ["Contrato temporal", "Rivadavia Banda Norte, Salta"],
    detail:
      "Dos sistemas en ocho meses: el control de ingreso y egreso municipal como prevención durante la pandemia, y la gestión de la farmacia del hospital.",
  },
  {
    period: "2019",
    dates: "jul. a dic. 2019",
    title: "Desarrollador web",
    notes: ["Prácticas", "Rosario de Lerma, Salta"],
    detail:
      "Sistema de control de estudiantes, desarrollado como proyecto final de carrera.",
  },
];
