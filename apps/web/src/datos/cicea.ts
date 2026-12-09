/**
 * Contenido del CENTRO (CICEA en general) y de cada línea, leído de Sanity.
 * Se edita en el Studio → sección "CICEA" y en las fichas de "Personas".
 *
 *   const { config, lineas, novedades, … } = await cicea();   portada y secciones del centro
 *   const { linea, proyectos, equipo } = await lineaDe(g);      página de una línea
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
  descripcion?: L[];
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

/** Una persona, como la muestran las tarjetas (PersonCard) */
export interface Integrante {
  nombre: string;
  formacion?: string;
  foto?: string;
  cargo?: L;
  descripcion?: L;
  cvuy?: string;
  distinciones?: L[];
}

export interface PublicacionCentro {
  anio: number;
  cita?: string;
  autores?: string;
  titulo?: string;
  medio?: string;
  doi?: string;
  enlace?: string;
  enPrensa?: boolean;
}

export interface ProyectoLinea {
  titulo: L;
  sigla?: string;
  resumen?: L;
  descripcion?: L[];
  enlaces?: { texto: string; url: string }[];
  logo?: string;
  imagen?: string;
}

export type CategoriaEquipo = "coordinacion" | "investigacion" | "estudiante" | "externo" | "alumni";

const L_ = "{es, en}";
const IMG = (campo: string) => `${campo}.asset->url`;
const ENTRADA = `titulo, fecha, tipo, "portada": ${IMG("portada")}, "texto": coalesce(resumen, pt::text(cuerpo)), fuente, curso`;
/** Campos de una persona para las tarjetas */
export const PERSONA = `nombre, formacion, "foto": ${IMG("foto")}, cargo${L_}, descripcion${L_}, cvuy`;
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
    | order(fecha desc) {${ENTRADA}},
  "cursos": *[_type == "entrada" && tipo == "formacion"] | order(fecha desc) {${ENTRADA}},
  // Dirección del centro e investigadores principales ("Mostrar en la portada del centro")
  "destacadas": *[_type == "persona" && destacada == true] {
    ${PERSONA}, "grupo": participaciones[categoria == "coordinacion"][0].grupo
  },
  "totalIntegrantes": count(*[_type == "persona" && count(participaciones[categoria in ${ACTIVOS}]) > 0]),
  "publicaciones": *[_type == "publicacion" && tipo != "registro"] | order(anio desc, orden asc) {
    anio, cita, autores, titulo, medio, doi, enlace, enPrensa
  }
}`;

type ConTexto<T> = Omit<T, "extracto"> & { texto?: string };
type Respuesta = {
  config: Omit<Configuracion, "ejes" | "redes" | "enlaces" | "maestriaDescripcion"> &
    Partial<Pick<Configuracion, "ejes" | "redes" | "enlaces" | "maestriaDescripcion">>;
  lineas: Linea[];
  novedades: ConTexto<Entrada>[];
  cursos: ConTexto<Entrada>[];
  destacadas: (Integrante & { grupo?: GroupId })[];
  totalIntegrantes: number;
  publicaciones: PublicacionCentro[];
};

/** Primeras ~`largo` letras del texto, cortando en una palabra */
function extracto(texto = "", largo = 200) {
  const limpio = texto.replace(/\s+/g, " ").trim();
  if (limpio.length <= largo) return limpio;
  return `${limpio.slice(0, limpio.lastIndexOf(" ", largo))}…`;
}

const ordenGrupo = (g?: GroupId) => (g ? groups.findIndex((x) => x.id === g) : 99);
const conExtracto = ({ texto, ...resto }: ConTexto<Entrada>): Entrada => ({ ...resto, extracto: extracto(texto) });
const esCoDirector = (p: Integrante) => /co-?director/i.test(p.cargo?.es ?? "");

export const cicea = enCache(async () => {
  const r = await consultar<Respuesta>(QUERY);
  return {
    ...r,
    config: { ejes: [], redes: [], enlaces: [], maestriaDescripcion: [], ...r.config } as Configuracion,
    // Las líneas en el mismo orden que el menú de grupos
    lineas: r.lineas.sort((a, b) => ordenGrupo(a.grupo) - ordenGrupo(b.grupo)),
    novedades: r.novedades.map(conExtracto),
    cursos: r.cursos.map(conExtracto),
    // Codirección primero; después, los investigadores principales en el orden de las líneas
    destacadas: r.destacadas.sort(
      (a, b) => Number(esCoDirector(b)) - Number(esCoDirector(a)) || ordenGrupo(a.grupo) - ordenGrupo(b.grupo),
    ),
  };
});

/* ───────────── Página de una línea ───────────── */

const QUERY_LINEA = /* groq */ `{
  "linea": *[_type == "linea" && grupo == $g][0] {
    grupo, resumen${L_}, "descripcion": descripcion[]${L_}, "imagen": ${IMG("imagen")}, sitioWeb
  },
  "proyectos": *[_type == "proyecto" && grupo == $g] | order(orden asc) {
    titulo${L_}, sigla, resumen${L_}, "descripcion": descripcion[]${L_}, "enlaces": enlaces[]{texto, url},
    "logo": ${IMG("logo")}, "imagen": ${IMG("imagen")}
  },
  "equipo": *[_type == "persona" && $g in participaciones[].grupo] {
    ${PERSONA}, "p": participaciones[grupo == $g][0]{categoria, orden}
  }
}`;

type RespuestaLinea = {
  linea?: Linea;
  proyectos: ProyectoLinea[];
  equipo: (Integrante & { p?: { categoria?: CategoriaEquipo; orden?: number } })[];
};

const ORDEN_CATEGORIA: CategoriaEquipo[] = ["coordinacion", "investigacion", "estudiante", "externo", "alumni"];

async function cargarLinea(g: GroupId) {
  const r = await consultar<RespuestaLinea>(QUERY_LINEA, { g });
  const equipo = r.equipo
    .map(({ p, ...persona }) => ({ ...persona, categoria: p?.categoria ?? "investigacion", orden: p?.orden ?? 999 }))
    .sort(
      (a, b) =>
        ORDEN_CATEGORIA.indexOf(a.categoria) - ORDEN_CATEGORIA.indexOf(b.categoria) ||
        a.orden - b.orden ||
        a.nombre.localeCompare(b.nombre, "es"),
    );
  return { ...r, equipo };
}

const lineas = new Map<GroupId, () => ReturnType<typeof cargarLinea>>();
/** Contenido de una línea: su texto, sus proyectos y su equipo (una consulta por línea y por build) */
export function lineaDe(g: GroupId) {
  if (!lineas.has(g)) lineas.set(g, enCache(() => cargarLinea(g)));
  return lineas.get(g)!();
}

/** URL de una imagen de Sanity con tamaño y formato óptimos */
export function imagenUrl(url: string | undefined, ancho: number, alto?: number) {
  if (!url) return undefined;
  const p = new URLSearchParams({ w: String(ancho), auto: "format", fit: alto ? "crop" : "max" });
  if (alto) p.set("h", String(alto));
  return `${url}?${p}`;
}
