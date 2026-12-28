/**
 * El sitio lee el contenido de Sanity (`src/datos/`). Las carpetas de `src/content/` son el origen de la
 * migración (`apps/studio/scripts/migrar.ts`), separadas por módulo:
 *   cicea/               el centro en general (institucional, líneas, integrantes, publicaciones, entradas)
 *   cognicion-numerica/  el grupo Cognición Numérica (proyectos, equipo, publicaciones, difusión, recursos)
 * Cada grupo nuevo suma su propia carpeta con la misma forma que cognicion-numerica/.
 */

/** Texto en español e inglés. `en` vacío = no traducido: la página lo indica, sin mezclar idiomas en silencio. */
export type L = { es: string; en?: string };

/** El texto en el idioma de la página, o en español si no está traducido. Donde se pueda, usar <T>, que además lo avisa. */
export const enIdioma = (v: L | undefined, lang: "es" | "en") => (v ? (lang === "en" && v.en) || v.es : "");

/** Saca los datos por confirmar (lo que va entre ⟦ y ⟧): para títulos, buscadores y el sitio publicado */
export const sinDudas = (texto: string) => texto.replace(/⟦[^⟧]*⟧/g, "").replace(/[⟦⟧]/g, "");

export function formatFecha(iso: string, lang: "es" | "en", precision: "dia" | "mes" | "anio" = "dia") {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return new Intl.DateTimeFormat(lang === "es" ? "es-UY" : "en-US", {
    timeZone: "UTC",
    year: "numeric",
    ...(precision !== "anio" ? { month: "long" } : {}),
    ...(precision === "dia" ? { day: "numeric" } : {}),
  }).format(date);
}
