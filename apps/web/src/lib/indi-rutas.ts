/**
 * Páginas del sitio de Evaluación del desarrollo (INDI). Las genera `[...ruta].astro` en cada idioma:
 * las secciones fijas más una por cada página y cada novedad cargada en Sanity.
 */
import { edRoutes, type EdRouteKey, type Lang } from "~/i18n/ui";
import { evaluacionDesarrollo, type SeccionPagina } from "~/datos/evaluacion-desarrollo";

export type Vista =
  | { tipo: "inicio" }
  | { tipo: "seccion"; clave: "sobre" | "recursos" | "familias" }
  | { tipo: "proyectos" | "equipo" | "publicaciones" | "novedades" | "contacto" }
  | { tipo: "pagina"; slug: string }
  | { tipo: "entrada"; slug: string };

/** Sección del menú en la que va cada tipo de página */
export const claveDeSeccion: Record<SeccionPagina, EdRouteKey> = {
  sobre: "sobre",
  dimension: "sobre",
  proyectos: "proyectos",
  recursos: "recursos",
  familias: "familias",
  otra: "paginas",
};

/** Dirección de una página o de una novedad, en cada idioma */
export const rutaPagina = (seccion: SeccionPagina, slug: string) => {
  const k = claveDeSeccion[seccion];
  return { es: `${edRoutes[k].es}${slug}/`, en: `${edRoutes[k].en}${slug}/` };
};
export const rutaEntrada = (slug: string) => ({ es: `${edRoutes.novedades.es}${slug}/`, en: `${edRoutes.novedades.en}${slug}/` });

/** Parte de la ruta debajo de la línea ("sobre-indi/historia-del-indi") */
const relativa = (url: string, lang: Lang) => url.slice(edRoutes.inicio[lang].length).replace(/\/$/, "") || undefined;

export async function rutasIndi(lang: Lang) {
  const { paginas, entradas } = await evaluacionDesarrollo();
  const fijas: [EdRouteKey, Vista][] = [
    ["inicio", { tipo: "inicio" }],
    ["sobre", { tipo: "seccion", clave: "sobre" }],
    ["recursos", { tipo: "seccion", clave: "recursos" }],
    ["familias", { tipo: "seccion", clave: "familias" }],
    ["proyectos", { tipo: "proyectos" }],
    ["equipo", { tipo: "equipo" }],
    ["publicaciones", { tipo: "publicaciones" }],
    ["novedades", { tipo: "novedades" }],
    ["contacto", { tipo: "contacto" }],
  ];
  return [
    ...fijas.map(([k, vista]) => ({ params: { ruta: relativa(edRoutes[k][lang], lang) }, props: { vista, paths: edRoutes[k], route: k } })),
    ...paginas
      .filter((p) => !p.principal)
      .map((p) => {
        const paths = rutaPagina(p.seccion, p.slug);
        return { params: { ruta: relativa(paths[lang], lang) }, props: { vista: { tipo: "pagina", slug: p.slug } as Vista, paths, route: claveDeSeccion[p.seccion] } };
      }),
    ...entradas.map((e) => {
      const paths = rutaEntrada(e.slug);
      return { params: { ruta: relativa(paths[lang], lang) }, props: { vista: { tipo: "entrada", slug: e.slug } as Vista, paths, route: "novedades" as EdRouteKey } };
    }),
  ];
}
