/**
 * Contenido del grupo COGNICIÓN NUMÉRICA, leído de Sanity (se edita en el Studio → sección "Cognición Numérica").
 * Devuelve las mismas formas que usaban las vistas con el contenido provisorio.
 *
 *   const { proyectos, equipo, … } = await cognicionNumerica();
 */
import { consultar, enCache } from "~/lib/sanity";
import { PERSONA } from "~/datos/cicea";
import type { L } from "~/content/comun";
import { HERRAMIENTAS, conImagen, type HerramientaSanity } from "~/datos/herramientas";
export { formatFecha, type L } from "~/content/comun";

export const GRUPO = "cognicion-numerica";

export interface Proyecto {
  slug: string;
  inicio: number;
  titulo: L;
  resumen?: L;
  financiador?: string;
  periodo?: L;
  responsables?: string[];
  marco?: L;
  estado?: L;
  pregunta?: L;
  poblacion?: L;
  etapas?: L[];
  equipo?: string[];
}

export interface Recurso {
  titulo: L;
  publico: ("docentes" | "familias" | "investigadores")[];
  tipo: "app" | "libro" | "plataforma";
  descripcion: L;
}

export type CategoriaEquipo = "coordinacion" | "investigacion" | "externo" | "alumni";

export interface Persona {
  nombre: string;
  formacion?: string;
  foto?: string;
  cargo?: L;
  descripcion?: L;
  cvuy?: string;
  distinciones?: L[];
  categoria: CategoriaEquipo;
}

export type TipoPublicacion = "articulo" | "capitulo" | "ponencia" | "libro" | "divulgacion" | "registro";

export interface Publicacion {
  autores: string;
  anio: number;
  titulo: string;
  tipo: TipoPublicacion;
  medio?: string;
  doi?: string;
  enlace?: string;
  enPrensa?: boolean;
}

export interface Difusion {
  titulo: string;
  medio: string;
  fecha: string; // ISO (año, año-mes o año-mes-día)
  precision: "dia" | "mes" | "anio";
  tipo: "prensa" | "charla" | "video" | "distincion";
  enlace?: string;
  personas?: string;
}

/**
 * Títulos y orden de los grupos de Equipo, al estilo de los laboratorios de referencia
 * (Carleton Math Lab, MCLL, MEMAT). Un grupo sin integrantes no se muestra.
 */
export const categoriasEquipo: { id: CategoriaEquipo; titulo: L }[] = [
  { id: "coordinacion", titulo: { es: "Coordinación", en: "Coordination" } },
  { id: "investigacion", titulo: { es: "Equipo de investigación", en: "Research team" } },
  { id: "externo", titulo: { es: "Colaboradores externos", en: "External collaborators" } },
  { id: "alumni", titulo: { es: "Alumni", en: "Alumni" } },
];

const L_ = "{es, en}";
const PUB = "autores, anio, titulo, tipo, medio, doi, enlace, enPrensa";

const QUERY = /* groq */ `{
  "linea": *[_type == "linea" && grupo == $g][0] {resumen${L_}, "descripcion": coalesce(descripcion[]${L_}, [])},
  "herramientas": ${HERRAMIENTAS},
  // Los proyectos sin año de inicio ("por confirmar") no se muestran todavía
  "proyectos": *[_type == "proyecto" && grupo == $g && defined(inicio)] | order(inicio desc, orden asc) {
    "slug": slug.current, inicio, titulo${L_}, resumen${L_}, financiador, periodo${L_}, responsables,
    marco${L_}, estado${L_}, pregunta${L_}, poblacion${L_}, "etapas": etapas[]${L_}, equipo
  },
  "equipo": *[_type == "persona" && $g in participaciones[].grupo] {
    ${PERSONA}, "distinciones": distinciones[]${L_},
    "p": participaciones[grupo == $g][0]{categoria, orden}
  },
  "publicaciones": *[_type == "publicacion" && $g in grupos && tipo != "registro"] | order(anio desc, orden asc) {${PUB}},
  "registros": *[_type == "publicacion" && $g in grupos && tipo == "registro"] | order(anio desc, orden asc) {${PUB}},
  "difusion": *[_type == "difusion" && $g in grupos] | order(fecha desc, orden asc) {titulo, medio, fecha, tipo, enlace, personas},
  "recursos": *[_type == "recurso" && grupo == $g] | order(orden asc) {titulo${L_}, publico, tipo, descripcion${L_}},
  "instituciones": *[_type == "institucion" && grupo == $g] | order(orden asc) {nombre, rol${L_}}
}`;

type Respuesta = {
  linea: { resumen: L; descripcion: L[] };
  herramientas: HerramientaSanity[];
  proyectos: Proyecto[];
  equipo: (Omit<Persona, "categoria"> & { p?: { categoria?: CategoriaEquipo; orden?: number } })[];
  publicaciones: Publicacion[];
  registros: Publicacion[];
  difusion: Omit<Difusion, "precision">[];
  recursos: Recurso[];
  instituciones: { nombre: string; rol: L }[];
};

const precisionDe = (fecha: string): Difusion["precision"] => (fecha.length === 4 ? "anio" : fecha.length === 7 ? "mes" : "dia");

export const cognicionNumerica = enCache(async () => {
  const { herramientas, ...r } = await consultar<Respuesta>(QUERY, { g: GRUPO });
  const fichas = herramientas.map(conImagen);
  return {
    ...r,
    /** PUMA, Matemáticas Monstruosas y Cajas Mágicas: cada una con su página dentro de Recursos */
    fichas,
    // Los materiales que ya tienen ficha no se repiten en la lista de recursos
    recursos: r.recursos.filter((x) => !fichas.some((f) => x.titulo.es.startsWith(f.nombre))),
    equipo: r.equipo
      .sort((a, b) => (a.p?.orden ?? 999) - (b.p?.orden ?? 999))
      .map(({ p, ...persona }): Persona => ({ ...persona, categoria: p?.categoria ?? "investigacion" })),
    difusion: r.difusion.map((d): Difusion => ({ ...d, precision: precisionDe(d.fecha) })),
  };
});
