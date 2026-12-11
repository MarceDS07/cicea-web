/**
 * Páginas de las líneas con el sitio común (Desarrollo del lenguaje y Tecnología y educación).
 * Las genera `[...ruta].astro` de cada línea en cada idioma.
 * Una sección existe (en la barra y como página) solo si tiene contenido en Sanity: al cargar, por ejemplo,
 * la primera novedad de la línea, aparece "Novedades" en el próximo build.
 */
import { lineaRoutes, type Lang, type LineaConSitio, type LineaRouteKey } from "~/i18n/ui";
import { sitioLinea, type SeccionPagina } from "~/datos/evaluacion-desarrollo";

export type VistaLinea =
  | { tipo: "inicio" | "sobre" | "investigacion" | "recursos" | "novedades" | "equipo" }
  | { tipo: "pagina"; slug: string }
  | { tipo: "entrada"; slug: string };

/** Sección de la barra en la que va cada tipo de página de Sanity */
export const seccionLinea: Record<SeccionPagina, LineaRouteKey> = {
  sobre: "sobre",
  dimension: "sobre",
  proyectos: "investigacion",
  recursos: "recursos",
  familias: "recursos",
  otra: "paginas",
};

export const rutaPagina = (g: LineaConSitio, seccion: SeccionPagina, slug: string) => {
  const k = seccionLinea[seccion];
  return { es: `${lineaRoutes[g][k].es}${slug}/`, en: `${lineaRoutes[g][k].en}${slug}/` };
};
export const rutaEntrada = (g: LineaConSitio, slug: string) => ({ es: `${lineaRoutes[g].novedades.es}${slug}/`, en: `${lineaRoutes[g].novedades.en}${slug}/` });

/** Secciones con contenido, en el orden de la barra */
export async function navLinea(g: LineaConSitio): Promise<LineaRouteKey[]> {
  const d = await sitioLinea(g);
  const hay: Record<string, boolean> = {
    sobre: d.paginas.some((p) => seccionLinea[p.seccion] === "sobre"),
    investigacion: d.proyectos.length + d.publicaciones.length > 0,
    recursos: d.recursos.length > 0 || d.paginas.some((p) => seccionLinea[p.seccion] === "recursos"),
    novedades: d.entradas.length > 0,
    equipo: d.equipo.length > 0,
  };
  return (["sobre", "investigacion", "recursos", "novedades", "equipo"] as const).filter((k) => hay[k]);
}

const relativa = (g: LineaConSitio, url: string, lang: Lang) => url.slice(lineaRoutes[g].inicio[lang].length).replace(/\/$/, "") || undefined;

export async function rutasDeLinea(g: LineaConSitio, lang: Lang) {
  const { paginas, entradas } = await sitioLinea(g);
  const secciones: LineaRouteKey[] = ["inicio", ...(await navLinea(g))];
  return [
    ...secciones.map((k) => ({ params: { ruta: relativa(g, lineaRoutes[g][k][lang], lang) }, props: { vista: { tipo: k } as VistaLinea, paths: lineaRoutes[g][k], route: k } })),
    // Cada página de Sanity tiene su dirección, salvo la principal de su sección (va en la sección misma)
    ...paginas
      .filter((p) => !p.principal || seccionLinea[p.seccion] === "paginas")
      .map((p) => {
        const paths = rutaPagina(g, p.seccion, p.slug);
        return { params: { ruta: relativa(g, paths[lang], lang) }, props: { vista: { tipo: "pagina", slug: p.slug } as VistaLinea, paths, route: seccionLinea[p.seccion] } };
      }),
    ...entradas.map((e) => {
      const paths = rutaEntrada(g, e.slug);
      return { params: { ruta: relativa(g, paths[lang], lang) }, props: { vista: { tipo: "entrada", slug: e.slug } as VistaLinea, paths, route: "novedades" as LineaRouteKey } };
    }),
  ];
}
