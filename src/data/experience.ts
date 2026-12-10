export type Milestone = {
  period: string;
  title: string;
  place: string;
  kind: "Trabajo" | "Formación" | "Proyecto final";
  detail: string;
};

export const milestones: Milestone[] = [
  {
    period: "2026",
    title: "Licenciatura en Informática",
    place: "Universidad Siglo 21",
    kind: "Formación",
    detail:
      "Trabajo final de graduación: ADA, una plataforma de auditoría documental con IA generativa.",
  },
  {
    period: "2021",
    title: "Cursos de JavaScript y React",
    place: "CoderHouse",
    kind: "Formación",
    detail: "Proyectos finales: Supermercado Ōkami y Jothti Design.",
  },
  {
    period: "2020-2021",
    title: "Secretario administrativo informático",
    place: "Legislatura de la Provincia de Salta",
    kind: "Trabajo",
    detail:
      "A cargo de los equipos informáticos de la oficina: digitalización de documentos físicos, capacitación del personal, redacción de notas y proyectos, mantenimiento de computadoras y control de padrones.",
  },
  {
    period: "2020",
    title: "Desarrollador freelance",
    place: "Farmacia del Hospital de Morillo",
    kind: "Trabajo",
    detail:
      "Aplicación web para el control de insumos farmacéuticos, con cálculo automático de las necesidades mensuales.",
  },
  {
    period: "2020",
    title: "Diseñador gráfico",
    place: "El Oasis de Gaona y Jothti Design",
    kind: "Trabajo",
    detail:
      "Manejo de redes y diseño de banners con CorelDRAW para El Oasis de Gaona, y el logo de Jothti Design.",
  },
  {
    period: "2018-2019",
    title: "Desarrollador",
    place: "Instituto C.E.A.",
    kind: "Proyecto final",
    detail:
      "Aplicación web para gestionar alumnos, cursos y aranceles, desarrollada para el instituto como proyecto final de la carrera de Técnico Analista en Sistemas.",
  },
];
