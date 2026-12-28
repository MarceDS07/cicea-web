/**
 * Contenido del CENTRO (CICEA en general), leído de Sanity. El de cada línea está en ~/datos/evaluacion-desarrollo (sitioLinea).
 * Se edita en el Studio → sección "CICEA" y en las fichas de "Personas".
 *
 *   const { config, lineas, novedades, … } = await cicea();   portada y secciones del centro
 */
import type { GroupId } from "@cicea/design-tokens/groups";
import { groups } from "@cicea/design-tokens/groups";
import { consultar, enCache } from "~/lib/sanity";
import { withBase } from "~/i18n/ui";
import type { L } from "~/content/comun";
import type { Bloque } from "~/datos/evaluacion-desarrollo";
export { formatFecha, type L } from "~/content/comun";

export interface Configuracion {
  nombre: L;
  bienvenida: L;
  lineasIntro: L;
  objetivo: L;
  cienciasCognitivas: L;
  ejes: { titulo: L; texto: L }[];
  /** Abre Nosotros: el primer párrafo va más grande */
  presentacion: L[];
  /** "Herramientas para el aula", en la portada. `url`: dirección en español dentro del sitio */
  herramientasPortada: { nombre: string; grupo: GroupId; texto?: L; edad?: L; url: string }[];
  laboratorio?: { titulo: L; parrafos: L[]; enlace?: { texto: L; url: string } };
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
  /** Dirección de su página en este sitio: /novedades/<slug>/ */
  slug: string;
  cuerpo: Bloque[];
  fecha: string;
  tipo: "blog" | "actividad" | "formacion";
  portada?: string;
  extracto: string;
  /** Dirección que tenía en el WordPress anterior de CICEA: se redirige a su página (ver pages/[...anterior].astro) */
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
const ENTRADA = `titulo, "slug": slug.current, "cuerpo": coalesce(cuerpo, []), fecha, tipo, "portada": ${IMG("portada")}, "texto": coalesce(resumen, pt::text(cuerpo)), fuente, curso`;
/** Campos de una persona para las tarjetas */
export const PERSONA = `nombre, formacion, "foto": ${IMG("foto")}, cargo${L_}, descripcion${L_}, cvuy`;
const ACTIVOS = `["coordinacion", "investigacion"]`;

const QUERY = /* groq */ `{
  "config": *[_id == "configuracion"][0] {
    nombre${L_}, bienvenida${L_}, lineasIntro${L_}, objetivo${L_}, cienciasCognitivas${L_},
    "ejes": ejes[]{titulo${L_}, texto${L_}}, "presentacion": presentacion[]${L_},
    "herramientasPortada": herramientasPortada[]{nombre, grupo, texto${L_}, edad${L_}, url},
    "laboratorio": laboratorio{titulo${L_}, "parrafos": coalesce(parrafos[]${L_}, []), enlace{texto${L_}, url}},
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
    ${PERSONA}, ordenPortada, "grupo": participaciones[categoria == "coordinacion"][0].grupo
  },
  "totalIntegrantes": count(*[_type == "persona" && count(participaciones[categoria in ${ACTIVOS}]) > 0]),
  "publicaciones": *[_type == "publicacion" && tipo != "registro"] | order(anio desc, orden asc) {
    anio, cita, autores, titulo, medio, doi, enlace, enPrensa
  }
}`;

type ConTexto<T> = Omit<T, "extracto"> & { texto?: string };
/** Listas que pueden venir vacías de Sanity */
type Listas = "ejes" | "presentacion" | "herramientasPortada" | "redes" | "enlaces" | "maestriaDescripcion";
type Respuesta = {
  config: Omit<Configuracion, Listas> & Partial<Pick<Configuracion, Listas>>;
  lineas: Linea[];
  novedades: ConTexto<Entrada>[];
  cursos: ConTexto<Entrada>[];
  destacadas: (Integrante & { grupo?: GroupId; ordenPortada?: number })[];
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

/** Página de una novedad o curso del centro */
export const rutaNovedad = (slug: string) => ({ es: withBase(`/novedades/${slug}/`), en: withBase(`/en/news/${slug}/`) });
const esCoDirector = (p: Integrante) => /co-?director/i.test(p.cargo?.es ?? "");

export const cicea = enCache(async () => {
  const r = await consultar<Respuesta>(QUERY);
  return {
    ...r,
    config: { ejes: [], presentacion: [], herramientasPortada: [], redes: [], enlaces: [], maestriaDescripcion: [], ...r.config } as Configuracion,
    // Las líneas en el mismo orden que el menú de grupos
    lineas: r.lineas.sort((a, b) => ordenGrupo(a.grupo) - ordenGrupo(b.grupo)),
    novedades: r.novedades.map(conExtracto),
    cursos: r.cursos.map(conExtracto),
    // Primero, quienes tienen "Orden en la portada" (menor antes); después, la codirección
    // y los investigadores principales en el orden de las líneas
    destacadas: r.destacadas.sort(
      (a, b) =>
        (a.ordenPortada ?? Infinity) - (b.ordenPortada ?? Infinity) ||
        Number(esCoDirector(b)) - Number(esCoDirector(a)) ||
        ordenGrupo(a.grupo) - ordenGrupo(b.grupo),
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
