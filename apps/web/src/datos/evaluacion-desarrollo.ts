/**
 * Contenido de EVALUACIÓN DEL DESARROLLO (el sitio del INDI), leído de Sanity.
 * Se edita en el Studio → Evaluación del desarrollo (páginas, novedades, proyectos, publicaciones,
 * instituciones) y en la ficha de la línea → pestaña "Sitio propio" (portada).
 *
 *   const d = await evaluacionDesarrollo();
 *
 * La misma consulta sirve para las líneas con el sitio común (Desarrollo del lenguaje y Tecnología y educación): sitioLinea(g).
 */
import type { GroupId } from "@cicea/design-tokens/groups";
import { consultar, enCache } from "~/lib/sanity";
import { PERSONA, type Integrante } from "~/datos/cicea";
import type { L } from "~/content/comun";
import { lineas as presentaciones, proyectos as textosProyectos } from "~/datos/textos-comunicacion";

export const GRUPO = "evaluacion-desarrollo";

/** Texto enriquecido de Sanity (Portable Text) tal cual lo guarda el Studio */
export type Bloque = {
  _type: string;
  _key: string;
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: { _type: "span"; text: string; marks?: string[] }[];
  markDefs?: { _key: string; _type: string; href?: string }[];
  url?: string;
  asset?: { url?: string };
  alt?: string;
  leyenda?: string;
  titulo?: string;
};

export type SeccionPagina = "sobre" | "dimension" | "proyectos" | "recursos" | "familias" | "otra";

export interface Pagina {
  titulo: L;
  slug: string;
  seccion: SeccionPagina;
  principal: boolean;
  orden: number;
  resumen?: L;
  imagen?: string;
  cuerpo: Bloque[];
  cuerpoEn?: Bloque[];
}

export interface EntradaIndi {
  titulo: string;
  tituloEn?: string;
  slug: string;
  tipo: "noticia" | "blog" | "actividad" | "formacion";
  fecha: string;
  portada?: string;
  resumen?: string;
  resumenEn?: string;
  cuerpo: Bloque[];
}

export interface ProyectoIndi {
  /** También es el id del proyecto en la página Investigación, para enlazarlo (#lexiland) */
  slug?: string;
  titulo: L;
  sigla?: string;
  logo?: string;
  resumen?: L;
  descripcion?: L[];
  responsables?: string[];
  financiador?: string;
  periodo?: L;
  imagen?: string;
  enlaces?: { texto: string; url: string }[];
}

export interface PublicacionIndi {
  tipo: string;
  anio: number;
  cita?: string;
  autores?: string;
  titulo?: string;
  medio?: string;
  doi?: string;
  enlace?: string;
  enPrensa?: boolean;
}

export type CategoriaIndi = "coordinacion" | "investigacion" | "estudiante" | "externo" | "alumni";

const L_ = "{es, en}";
const IMG = (campo: string) => `${campo}.asset->url`;
/** Cuerpo con las imágenes resueltas a su URL */
const CUERPO = (campo: string) => `${campo}[]{..., _type == "imagenConTexto" => {"asset": {"url": asset->url}}}`;

const QUERY = /* groq */ `{
  "linea": *[_type == "linea" && grupo == $g][0] {
    resumen${L_}, investigacion${L_}, "descripcion": descripcion[]${L_}, sitioNombre, sitioTitulo${L_}, sitioBajada${L_}, sitioEmail, "imagen": ${IMG("imagen")},
    "destacados": sitioDestacados[]{titulo${L_}, texto${L_}, "boton": boton{texto, url}}
  },
  "paginas": *[_type == "pagina" && grupo == $g] | order(orden asc) {
    titulo${L_}, "slug": slug.current, seccion, "principal": coalesce(principal, false), "orden": coalesce(orden, 99),
    resumen${L_}, "imagen": ${IMG("imagen")}, "cuerpo": ${CUERPO("cuerpo")}, "cuerpoEn": ${CUERPO("cuerpoEn")}
  },
  "entradas": *[_type == "entrada" && $g in grupos] | order(fecha desc) {
    titulo, tituloEn, "slug": slug.current, tipo, fecha, "portada": ${IMG("portada")}, resumen, resumenEn,
    "cuerpo": ${CUERPO("cuerpo")}
  },
  "proyectos": *[_type == "proyecto" && grupo == $g] | order(orden asc) {
    "slug": slug.current, titulo${L_}, sigla, resumen${L_}, "descripcion": descripcion[]${L_}, responsables, financiador, periodo${L_},
    "imagen": ${IMG("imagen")}, "logo": ${IMG("logo")}, "enlaces": enlaces[]{texto, url}
  },
  "publicaciones": *[_type == "publicacion" && $g in grupos && tipo != "registro"] | order(anio desc, orden asc) {
    tipo, anio, cita, autores, titulo, medio, doi, enlace, enPrensa
  },
  "equipo": *[_type == "persona" && $g in participaciones[].grupo] {
    ${PERSONA}, "p": participaciones[grupo == $g][0]{categoria, orden}
  },
  "instituciones": *[_type == "institucion" && grupo == $g] | order(orden asc) {
    nombre, url, "logo": ${IMG("logo")}
  },
  "recursos": *[_type == "recurso" && grupo == $g] | order(orden asc) {
    titulo${L_}, tipo, publico, descripcion${L_}, enlace
  }
}`;

type Respuesta = {
  linea?: {
    resumen?: L;
    investigacion?: L;
    descripcion?: L[];
    sitioNombre?: string;
    sitioTitulo?: L;
    sitioBajada?: L;
    sitioEmail?: string;
    imagen?: string;
    destacados?: { titulo: L; texto?: L; boton?: { texto: string; url: string } }[];
  };
  paginas: (Omit<Pagina, "cuerpo"> & { cuerpo?: Bloque[] })[];
  entradas: (Omit<EntradaIndi, "cuerpo"> & { cuerpo?: Bloque[] })[];
  proyectos: ProyectoIndi[];
  publicaciones: PublicacionIndi[];
  equipo: (Integrante & { p?: { categoria?: CategoriaIndi; orden?: number } })[];
  instituciones: { nombre: string; url?: string; logo?: string }[];
  recursos: RecursoLinea[];
};

export interface RecursoLinea {
  titulo: L;
  tipo?: string;
  publico?: string[];
  descripcion?: L;
  enlace?: string;
}

const ORDEN: CategoriaIndi[] = ["coordinacion", "investigacion", "estudiante", "externo", "alumni"];

async function cargar(g: GroupId) {
  const r = await consultar<Respuesta>(QUERY, { g });
  const equipo = r.equipo
    .map(({ p, ...persona }) => ({ ...persona, categoria: p?.categoria ?? "investigacion", orden: p?.orden ?? 999 }))
    .sort((a, b) => ORDEN.indexOf(a.categoria) - ORDEN.indexOf(b.categoria) || a.orden - b.orden || a.nombre.localeCompare(b.nombre, "es"));
  return {
    ...r,
    // En Evaluación del desarrollo, el título y la bajada de Sanity son los del INDI: la portada abre con la línea
    linea: { destacados: [], ...r.linea, ...presentaciones[g], ...(presentaciones[g].sitioTitulo && { sitioBajada: undefined }) },
    proyectos: r.proyectos.map((p) => {
      const t = textosProyectos[p.slug ?? ""];
      return t ? { ...p, resumen: t.resumen, descripcion: [...t.ampliado, ...(p.descripcion ?? [])] } : p;
    }),
    paginas: r.paginas.filter((p) => p.slug).map((p) => ({ ...p, cuerpo: p.cuerpo ?? [] })) as Pagina[],
    entradas: r.entradas.filter((e) => e.slug).map((e) => ({ ...e, cuerpo: e.cuerpo ?? [] })) as EntradaIndi[],
    equipo,
  };
}

const cache = new Map<GroupId, () => ReturnType<typeof cargar>>();
/** Todo el contenido de una línea con sitio propio (una consulta por línea y por build) */
export function sitioLinea(g: GroupId) {
  if (!cache.has(g)) cache.set(g, enCache(() => cargar(g)));
  return cache.get(g)!();
}
export const evaluacionDesarrollo = () => sitioLinea(GRUPO);

/** Primeras ~`largo` letras de un cuerpo, para resúmenes */
export function textoPlano(bloques: Bloque[] = [], largo = 220) {
  const t = bloques
    .filter((b) => b._type === "block" && !b.style?.startsWith("h"))
    .map((b) => (b.children ?? []).map((c) => c.text).join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return t.length <= largo ? t : `${t.slice(0, t.lastIndexOf(" ", largo))}…`;
}
