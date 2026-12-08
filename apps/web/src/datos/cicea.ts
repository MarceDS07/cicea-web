/**
 * Contenido del CENTRO (CICEA en general), leído de Sanity (se edita en el Studio → sección "CICEA").
 * Lo usa la portada del sitio: presentación, líneas, novedades, formación, integrantes, publicaciones y contacto.
 *
 *   const { config, lineas, novedades, … } = await cicea();
 */
import type { GroupId } from "@cicea/design-tokens/groups";
import { groups } from "@cicea/design-tokens/groups";
import { consultar, enCache } from "~/lib/sanity";
import type { L } from "~/content/comun";
export { formatFecha, type L } from "~/content/comun";

export interface Configuracion {
  nombre: L;
  bienvenida: L;
  lineasIntro: L;
  objetivo: L;
  cienciasCognitivas: L;
  ejes: { titulo: L; texto: L }[];
  direccion?: string;
  telefono?: string;
  email?: string;
  redes: { texto: string; url: string }[];
  enlaces: { texto: string; url: string; logo?: string }[];
  maestriaNombre?: L;
  maestriaDescripcion: L[];
  maestriaSitio?: string;
  maestriaEmail?: string;
  maestriaLogo?: string;
}

export interface Linea {
  grupo: GroupId;
  resumen: L;
  imagen?: string;
  sitioWeb?: string;
}

export interface Entrada {
  titulo: string;
  fecha: string;
  tipo: "blog" | "actividad" | "formacion";
  portada?: string;
  extracto: string;
  /** Dirección de la entrada en el sitio actual de CICEA */
  fuente?: string;
  curso?: { inicio?: string; finalizado?: boolean; destinatarios?: string; modalidad?: string };
}

export interface Integrante {
  nombre: string;
  formacion?: string;
  foto?: string;
  grupos: GroupId[];
  coordinacion: boolean;
}

export interface PublicacionCentro {
  anio: number;
  cita?: string;
  autores?: string;
  titulo?: string;
  medio?: string;
  doi?: string;
  enlace?: string;
}

const L_ = "{es, en}";
const IMG = (campo: string) => `${campo}.asset->url`;
const ENTRADA = `titulo, fecha, tipo, "portada": ${IMG("portada")}, "texto": coalesce(resumen, pt::text(cuerpo)), fuente, curso`;
const ACTIVOS = `["coordinacion", "investigacion"]`;

const QUERY = /* groq */ `{
  "config": *[_id == "configuracion"][0] {
    nombre${L_}, bienvenida${L_}, lineasIntro${L_}, objetivo${L_}, cienciasCognitivas${L_},
    "ejes": ejes[]{titulo${L_}, texto${L_}},
    direccion, telefono, email,
    "redes": redes[]{texto, url},
    "enlaces": enlacesDeInteres[]{texto, url, "logo": ${IMG("logo")}},
    maestriaNombre${L_}, "maestriaDescripcion": maestriaDescripcion[]${L_}, maestriaSitio, maestriaEmail,
    "maestriaLogo": ${IMG("maestriaLogo")}
  },
  "lineas": *[_type == "linea"] {grupo, resumen${L_}, "imagen": ${IMG("imagen")}, sitioWeb},
  // Novedades del centro (las de cada grupo van en el sitio del grupo)
  "novedades": *[_type == "entrada" && tipo in ["blog", "actividad"] && count(coalesce(grupos, [])) == 0]
    | order(fecha desc) [0...6] {${ENTRADA}},
  "cursos": *[_type == "entrada" && tipo == "formacion"] | order(fecha desc) {${ENTRADA}},
  "integrantes": *[_type == "persona" && count(participaciones[categoria in ${ACTIVOS}]) > 0] {
    nombre, formacion, "foto": ${IMG("foto")},
    "grupos": participaciones[categoria in ${ACTIVOS}].grupo,
    "coordinacion": count(participaciones[categoria == "coordinacion"]) > 0
  },
  "publicaciones": *[_type == "publicacion" && tipo != "registro"] | order(anio desc, orden asc) [0...5] {
    anio, cita, autores, titulo, medio, doi, enlace
  },
  "totalPublicaciones": count(*[_type == "publicacion" && tipo != "registro"])
}`;

type Respuesta = {
  config: Omit<Configuracion, "ejes" | "redes" | "enlaces" | "maestriaDescripcion"> &
    Partial<Pick<Configuracion, "ejes" | "redes" | "enlaces" | "maestriaDescripcion">>;
  lineas: Linea[];
  novedades: (Omit<Entrada, "extracto"> & { texto?: string })[];
  cursos: (Omit<Entrada, "extracto"> & { texto?: string })[];
  integrantes: Integrante[];
  publicaciones: PublicacionCentro[];
  totalPublicaciones: number;
};

/** Primeras ~`largo` letras del texto, cortando en una palabra */
function extracto(texto = "", largo = 200) {
  const limpio = texto.replace(/\s+/g, " ").trim();
  if (limpio.length <= largo) return limpio;
  return `${limpio.slice(0, limpio.lastIndexOf(" ", largo))}…`;
}

const ordenGrupo = (g: GroupId) => groups.findIndex((x) => x.id === g);
const conExtracto = (e: Respuesta["novedades"][number]): Entrada => {
  const { texto, ...resto } = e;
  return { ...resto, extracto: extracto(texto) };
};

export const cicea = enCache(async () => {
  const r = await consultar<Respuesta>(QUERY);
  return {
    ...r,
    config: { ejes: [], redes: [], enlaces: [], maestriaDescripcion: [], ...r.config } as Configuracion,
    // Las líneas en el mismo orden que el menú de grupos
    lineas: r.lineas.sort((a, b) => ordenGrupo(a.grupo) - ordenGrupo(b.grupo)),
    novedades: r.novedades.map(conExtracto),
    cursos: r.cursos.map(conExtracto),
    // Dirección primero, después por orden alfabético
    integrantes: r.integrantes.sort(
      (a, b) => Number(b.coordinacion) - Number(a.coordinacion) || a.nombre.localeCompare(b.nombre, "es"),
    ),
  };
});

/** URL de una imagen de Sanity con tamaño y formato óptimos */
export function imagenUrl(url: string | undefined, ancho: number, alto?: number) {
  if (!url) return undefined;
  const p = new URLSearchParams({ w: String(ancho), auto: "format", fit: alto ? "crop" : "max" });
  if (alto) p.set("h", String(alto));
  return `${url}?${p}`;
}
