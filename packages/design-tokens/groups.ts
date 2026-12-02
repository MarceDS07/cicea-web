/**
 * Grupos (subsecciones) de CICEA.
 * `id` = valor de `data-group` y del campo `grupo` en Sanity.
 * `path` = ruta base del grupo dentro del sitio de CICEA, en cada idioma.
 */
export const groups = [
  {
    id: "evaluacion-desarrollo",
    es: "Evaluación del desarrollo",
    en: "Developmental assessment",
    path: { es: "/evaluacion-desarrollo/", en: "/en/developmental-assessment/" },
  },
  {
    id: "desarrollo-lenguaje",
    es: "Desarrollo del lenguaje",
    en: "Language development",
    path: { es: "/desarrollo-lenguaje/", en: "/en/language-development/" },
  },
  {
    id: "cognicion-numerica",
    es: "Cognición Numérica",
    en: "Numerical Cognition",
    path: { es: "/cognicion-numerica/", en: "/en/numerical-cognition/" },
  },
  {
    id: "tecnologia-educacion",
    es: "Tecnología y educación",
    en: "Technology and education",
    path: { es: "/tecnologia-educacion/", en: "/en/technology-education/" },
  },
] as const;

export type GroupId = (typeof groups)[number]["id"];
export type Group = (typeof groups)[number];

export function groupById(id: GroupId): Group {
  return groups.find((g) => g.id === id)!;
}
