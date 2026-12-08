/**
 * Datos institucionales de CICEA.
 * Fuente: sitio actual (www.cicea.ei.udelar.edu.uy), páginas Inicio, Nosotros y Contacto (importado el 8 dic. 2026).
 * `en` vacío = no traducido todavía.
 */

import type { L } from "../comun";

export const centro = {
  sigla: "CICEA",
  nombre: {
    es: "Centro Interdisciplinario en Cognición para la Enseñanza y el Aprendizaje",
    en: "Interdisciplinary Center for Cognition in Teaching and Learning",
  } as L,
  institucion: "Universidad de la República (Udelar)",
  /** Texto de bienvenida de la portada */
  bienvenida: {
    es: "En el Centro Interdisciplinario en Cognición para la Enseñanza y el Aprendizaje desarrollamos actividades de docencia, investigación y extensión con el objetivo de fortalecer el aporte de las Ciencias Cognitivas a la Educación.",
  } as L,
  /** Párrafo de "Líneas de investigación" en la portada */
  lineasIntro: {
    es: "La investigación en el CICEA se estructura en torno a cuatro líneas principales que fomentan la colaboración interdisciplinaria entre sus miembros. Estas líneas se centran en áreas del conocimiento básico y el aplicado donde la educación puede aprovechar los beneficios de las Ciencias Cognitivas.",
  } as L,
};

/** Página "Nosotros" */
export const nosotros = {
  objetivo: {
    es: "CICEA tiene como objetivo crear una estructura académica en la Universidad de la República (UdelaR) que fomente la colaboración entre docentes e investigadores que trabajan en la conexión entre las Ciencias Cognitivas y el desarrollo de aplicaciones educativas.",
  } as L,
  cienciasCognitivas: {
    es: "Las Ciencias Cognitivas engloban un conjunto de disciplinas dedicadas a investigar cómo diversos organismos acumulan, utilizan y procesan conocimiento para desenvolverse en el mundo, ya sea que se trate de seres vivos o máquinas. Estas ciencias aportan conocimientos fundamentales sobre la adquisición y desarrollo de competencias relacionadas con el lenguaje, las diferentes formas de pensamiento necesarias en el aprendizaje científico, así como el pensamiento abstracto en general. Las áreas de estudio involucradas son variadas e incluyen, como mínimo, la Neurociencia, la Psicología, la Computación, la Lingüística, la Antropología y la Filosofía.",
  } as L,
  ejes: [
    {
      titulo: { es: "Docencia", en: "Teaching" } as L,
      texto: {
        es: "La docencia desempeña un papel fundamental en la promoción de la interacción interdisciplinaria al formar profesionales capaces de impulsar la investigación. En el CICEA, nuestra principal actividad de enseñanza de posgrado es la Maestría en Ciencias Cognitivas.",
      } as L,
    },
    {
      titulo: { es: "Investigación", en: "Research" } as L,
      texto: {
        es: "La investigación en el CICEA se estructura en torno a cuatro líneas principales que fomentan la colaboración interdisciplinaria entre sus miembros. Estas líneas de investigación se centran en áreas del conocimiento básico y el aplicado donde la educación puede aprovechar los beneficios de las Ciencias Cognitivas.",
      } as L,
    },
    {
      titulo: { es: "Extensión", en: "Outreach" } as L,
      texto: {
        es: "Nuestras actividades en el Centro cobran significado cuando establecemos una interacción sólida con los agentes del sistema educativo. Hemos desarrollado una política de extensión centrada en la capacitación de docentes en estos temas. Además de participar directamente en nuestros proyectos de investigación, ofrecemos programas de formación y acceso a nuestra Maestría para profesores y maestros.",
      } as L,
    },
  ],
};

export const contacto = {
  direccion: "José Enrique Rodó 1839 bis, Montevideo, Uruguay",
  telefono: "+598 2402 0297",
  telefonoHref: "tel:+59824020297",
  email: "cicea@ei.udelar.edu.uy",
};

export const redes = [
  { nombre: "Facebook", url: "https://www.facebook.com/cicea.udelar" },
  { nombre: "X", url: "https://x.com/CICEAuy" },
  { nombre: "Instagram", url: "https://www.instagram.com/ciceauy/" },
];

/** "Links de interés" del pie de la portada */
export const enlacesDeInteres = [
  { nombre: "Centro de Investigación Básica en Psicología (CIBPsi)", url: "https://cibpsi.psico.edu.uy/", logo: "/media/cicea/logos/cibpsi.png" },
  { nombre: "Maestría en Ciencias Cognitivas", url: "https://mcc.ei.udelar.edu.uy/", logo: "/media/cicea/logos/mcc.png" },
  { nombre: "Universidad de la República", url: "https://udelar.edu.uy/", logo: "/media/cicea/logos/udelar.png" },
];

/** Logo de CICEA usado en el sitio actual (el sitio nuevo usa el del manual de identidad) */
export const logoAnterior = "/media/cicea/logos/cicea.png";
