/**
 * Páginas del sitio de Desarrollo del lenguaje. Las genera `[...ruta].astro` en cada idioma.
 * Una sección existe (en la barra y como página) solo si tiene contenido en Sanity: al cargar, por ejemplo,
 * la primera novedad de la línea, aparece "Novedades" en el próximo build.
 */
import { dlRoutes, type DlRouteKey, type Lang } from "~/i18n/ui";
import { sitioLinea, type SeccionPagina } from "~/datos/evaluacion-desarrollo";

export const GRUPO_DL = "desarrollo-lenguaje" as const;

export type VistaDl =
  | { tipo: "inicio" | "sobre" | "investigacion" | "recursos" | "novedades" | "equipo" }
  | { tipo: "pagina"; slug: string }
  | { tipo: "entrada"; slug: string };

/** Sección de la barra en la que va cada tipo de página de Sanity */
export const seccionDl: Record<SeccionPagina, DlRouteKey> = {
  sobre: "sobre",
  dimension: "sobre",
  proyectos: "investigacion",
  recursos: "recursos",
  familias: "recursos",
  otra: "paginas",
};

export const rutaPaginaDl = (seccion: SeccionPagina, slug: string) => {
  const k = seccionDl[seccion];
  return { es: `${dlRoutes[k].es}${slug}/`, en: `${dlRoutes[k].en}${slug}/` };
};
export const rutaEntradaDl = (slug: string) => ({ es: `${dlRoutes.novedades.es}${slug}/`, en: `${dlRoutes.novedades.en}${slug}/` });

/** Secciones con contenido, en el orden de la barra */
export async function dlNav(): Promise<DlRouteKey[]> {
  const d = await sitioLinea(GRUPO_DL);
  const hay: Record<string, boolean> = {
    sobre: d.paginas.some((p) => seccionDl[p.seccion] === "sobre"),
    investigacion: d.proyectos.length + d.publicaciones.length > 0,
    recursos: d.recursos.length > 0 || d.paginas.some((p) => seccionDl[p.seccion] === "recursos"),
    novedades: d.entradas.length > 0,
    equipo: d.equipo.length > 0,
  };
  return (["sobre", "investigacion", "recursos", "novedades", "equipo"] as const).filter((k) => hay[k]);
}

const relativa = (url: string, lang: Lang) => url.slice(dlRoutes.inicio[lang].length).replace(/\/$/, "") || undefined;

export async function rutasLenguaje(lang: Lang) {
  const { paginas, entradas } = await sitioLinea(GRUPO_DL);
  const secciones: DlRouteKey[] = ["inicio", ...(await dlNav())];
  return [
    ...secciones.map((k) => ({ params: { ruta: relativa(dlRoutes[k][lang], lang) }, props: { vista: { tipo: k } as VistaDl, paths: dlRoutes[k], route: k } })),
    // Cada página de Sanity tiene su dirección, salvo la principal de su sección (va en la sección misma)
    ...paginas
      .filter((p) => !p.principal || seccionDl[p.seccion] === "paginas")
      .map((p) => {
        const paths = rutaPaginaDl(p.seccion, p.slug);
        return { params: { ruta: relativa(paths[lang], lang) }, props: { vista: { tipo: "pagina", slug: p.slug } as VistaDl, paths, route: seccionDl[p.seccion] } };
      }),
    ...entradas.map((e) => {
      const paths = rutaEntradaDl(e.slug);
      return { params: { ruta: relativa(paths[lang], lang) }, props: { vista: { tipo: "entrada", slug: e.slug } as VistaDl, paths, route: "novedades" as DlRouteKey } };
    }),
  ];
}
