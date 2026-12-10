/** Etiqueta (en singular) de la categoría de cada integrante, para la marca de su tarjeta. */
import type { Lang } from "~/i18n/ui";

export const ORDEN_EQUIPO = ["coordinacion", "investigacion", "estudiante", "externo"] as const;

const ETIQUETAS: Record<string, Record<Lang, string>> = {
  coordinacion: { es: "Coordinación", en: "Coordination" },
  investigacion: { es: "Investigación", en: "Research" },
  estudiante: { es: "Estudiante", en: "Student" },
  externo: { es: "Colaboración", en: "Collaborator" },
  alumni: { es: "Integrante anterior", en: "Former member" },
};

export const etiquetaCategoria = (cat: string | undefined, lang: Lang) => (cat ? ETIQUETAS[cat]?.[lang] : undefined);

/** Integrantes actuales (sin alumni), en el orden de las categorías y con su etiqueta */
export const conEtiqueta = <P extends { categoria?: string }>(equipo: P[], lang: Lang) =>
  ORDEN_EQUIPO.flatMap((cat) => equipo.filter((p) => p.categoria === cat)).map((p) => ({ ...p, etiqueta: etiquetaCategoria(p.categoria, lang) }));
