import type { Entry } from "./experience";

export type Course = {
  year: string;
  title: string;
  place: string;
  note?: string;
};

export const degrees: Entry[] = [
  {
    period: "2021-2026",
    dates: "mar. 2021 a dic. 2026",
    title: "Licenciatura en Informática",
    place: "Universidad Siglo 21",
    detail:
      "Me recibí en diciembre de 2026. Trabajo final de graduación: ADA, una plataforma de auditoría documental con IA generativa.",
  },
  {
    period: "2021-2024",
    dates: "mar. 2021 a mar. 2024",
    title: "Analista Universitario en Sistemas de Computación",
    place: "Universidad Siglo 21",
  },
  {
    period: "2017-2020",
    title: "Analista en Sistemas",
    place: "Instituto Superior del Milagro N° 8207",
  },
  {
    period: "2017-2019",
    title: "Analista Programador",
    place: "Instituto Superior del Milagro N° 8207",
  },
];

export const courses: Course[] = [
  {
    year: "2022",
    title: "CSS3 y CSS avanzado",
    place: "Udemy",
  },
  {
    year: "2021-2022",
    title: "Introducción a la programación en Python",
    place: "Universidad Nacional de Salta",
    note: "Proyecto Salta 1000 Programadores",
  },
  {
    year: "2021",
    title: "Programación básica",
    place: "Platzi",
  },
  {
    year: "2021",
    title: "React JS",
    place: "Coderhouse",
  },
  {
    year: "2020",
    title: "JavaScript",
    place: "Coderhouse",
  },
];
