/**
 * Formación: cursos de CICEA y la Maestría en Ciencias Cognitivas.
 * Fuente: página Formación del sitio actual y las entradas de cada curso (importado el 8 dic. 2026).
 * El detalle completo de cada curso está en `entradas/<slug>.md`.
 */

import type { L } from "../comun";

export interface Curso {
  titulo: L;
  /** Slug de la entrada con el detalle */
  entrada: string;
  inicio: string;
  finalizado: boolean;
  destinatarios?: L;
  modalidad?: L;
  imagen: string;
}

export const cursos: Curso[] = [
  {
    titulo: { es: "Aportes de las Ciencias Cognitivas a la Educación: Bases Socioemocionales de la enseñanza" },
    entrada: "aportes-de-las-ciencias-cognitivas-a-la-educacion-bases-socioemocionales-de-la-ensenanza",
    inicio: "9 de agosto de 2024",
    finalizado: true,
    destinatarios: { es: "Docentes de educación inicial y primaria." },
    modalidad: { es: "Virtual, 6 encuentros los sábados de 9:00 a 12:00, con materiales en la plataforma EVA." },
    imagen: "/media/cicea/formacion/bases-socioemocionales.jpeg",
  },
  {
    titulo: { es: "Aportes de las Ciencias Cognitivas a la Educación: Bases cognitivas de la enseñanza" },
    entrada: "aportes-de-las-ciencias-cognitivas-a-la-educacion-bases-cognitivas-de-la-ensenanza",
    // La página Formación dice "18 de mayo"; la entrada del curso, "3 de mayo" (finaliza el 14 de junio). Confirmar.
    inicio: "3 de mayo de 2024",
    finalizado: true,
    destinatarios: { es: "Docentes, maestros y educadores de todos los niveles." },
    modalidad: { es: "Virtual, los sábados de 9 a 12 horas." },
    imagen: "/media/cicea/formacion/bases-cognitivas.jpg",
  },
];

export const maestria = {
  nombre: { es: "Maestría en Ciencias Cognitivas", en: "Master's in Cognitive Science" } as L,
  descripcion: [
    {
      es: "La Maestría en Ciencias Cognitivas es un programa de formación de posgrado que integra el trabajo conjunto de las facultades de Ingeniería, Psicología y Ciencias de la Universidad de la República (Uruguay).",
    },
    {
      es: "Su meta es capacitar en el campo de las Ciencias Cognitivas, un ámbito que combina diversas áreas del conocimiento dedicadas a estudiar cómo distintos agentes —humanos o artificiales— adquieren, manejan y aplican información para interactuar con su entorno.",
    },
  ] as L[],
  sitioWeb: "https://mcc.ei.udelar.edu.uy/",
  email: "mcc@ei.udelar.edu.uy",
  logo: "/media/cicea/logos/mcc.png",
};
