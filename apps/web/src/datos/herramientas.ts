/**
 * Herramientas de las líneas (PUMA, Cajas Mágicas, INDI, FODI…), leídas de Sanity.
 * Se editan en el Studio → la línea → "Herramientas". En Cognición Numérica cada una tiene su página
 * (views/Ficha.astro); en Evaluación del desarrollo son tarjetas en la portada de la línea (views/Indi.astro).
 */
import { withBase } from "~/i18n/ui";
import type { L } from "~/content/comun";

export interface Herramienta {
  slug: string;
  /** Nombre corto, para tarjetas y enlaces */
  nombre: string;
  titulo: L;
  etiqueta?: L;
  bajada?: L;
  parrafos: L[];
  datos: { nombre: L; valor: L }[];
  /** Direcciones internas en español (rutaInterna las pasa al idioma) o externas */
  enlaces: { texto: L; url: string }[];
  /** `encuadre`: qué parte se ve al recortarla (object-position) */
  imagen?: { src: string; alt?: L; encuadre?: string };
}

const L_ = "{es, en}";
/** Consulta de las herramientas de un grupo ($g) */
export const HERRAMIENTAS = /* groq */ `*[_type == "herramienta" && grupo == $g && defined(slug.current)] | order(orden asc) {
  "slug": slug.current, nombre, titulo${L_}, etiqueta${L_}, bajada${L_},
  "parrafos": coalesce(parrafos[]${L_}, []),
  "datos": coalesce(datos[]{nombre${L_}, valor${L_}}, []),
  "enlaces": coalesce(enlaces[]{texto${L_}, url}, []),
  "foto": select(defined(imagen.asset) => {"url": imagen.asset->url, "alt": imagen.alt${L_}, "x": imagen.hotspot.x, "y": imagen.hotspot.y})
}`;

export type HerramientaSanity = Omit<Herramienta, "imagen"> & { foto?: { url: string; alt?: L; x?: number; y?: number } };

/** Fotos que ya tiene el sitio: se usan mientras la herramienta no tenga una cargada en el Studio */
const FOTOS: Record<string, Herramienta["imagen"]> = {
  puma: {
    src: withBase("/media/cicea/proyectos/puma-aula.webp"),
    alt: { es: "Niños de túnica usando PUMA en tablets, con auriculares", en: "Schoolchildren using PUMA on tablets, wearing headphones" },
    encuadre: "62% 50%",
  },
  "matematicas-monstruosas": {
    src: withBase("/media/cicea/proyectos/monstruosas-collage.webp"),
    alt: { es: "Tapa del libro Matemáticas Monstruosas y cuatro escenas de la app", en: "Cover of the Matemáticas Monstruosas book and four scenes from the app" },
    encuadre: "0% 50%",
  },
  "cajas-magicas": {
    src: withBase("/media/cicea/proyectos/cajas-magicas.webp"),
    alt: { es: "La caja electrónica y las cartas del juego", en: "The electronic box and the game's cards" },
    encuadre: "50% 72%",
  },
};

const pct = (n = 0.5) => `${Math.round(n * 100)}%`;
export const conImagen = ({ foto, ...h }: HerramientaSanity): Herramienta => ({
  ...h,
  imagen: foto ? { src: `${foto.url}?w=1600&auto=format`, alt: foto.alt, encuadre: `${pct(foto.x)} ${pct(foto.y)}` } : FOTOS[h.slug],
});
