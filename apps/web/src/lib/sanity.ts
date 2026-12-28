/**
 * Cliente de Sanity para leer el contenido al generar el sitio.
 * El dataset es público: no hace falta token. El ID del proyecto no es secreto.
 * Se puede cambiar con PUBLIC_SANITY_PROJECT_ID / PUBLIC_SANITY_DATASET (p. ej. para un dataset de prueba).
 */
import { createClient, type QueryParams } from "@sanity/client";
import { sinDudas } from "~/content/comun";

export const sanity = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || "55ojf9dw",
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-01-01",
  // Sin CDN: al publicar en el Studio y volver a generar el sitio, se lee lo último
  useCdn: false,
  perspective: "published",
});

/**
 * Quita los null que devuelve GROQ para campos vacíos, así las vistas reciben `undefined` como antes.
 * En el sitio publicado saca también los datos por confirmar (entre ⟦ y ⟧); en desarrollo, <T> los resalta.
 */
function sinNulos<T>(valor: T): T {
  if (typeof valor === "string") return (import.meta.env.DEV ? valor : sinDudas(valor)) as T;
  if (Array.isArray(valor)) return valor.map(sinNulos) as T;
  if (valor && typeof valor === "object") {
    return Object.fromEntries(Object.entries(valor).filter(([, v]) => v !== null).map(([k, v]) => [k, sinNulos(v)])) as T;
  }
  return valor;
}

export async function consultar<T>(groq: string, params: QueryParams = {}): Promise<T> {
  return sinNulos(await sanity.fetch<T>(groq, params));
}

/**
 * Guarda el resultado durante la generación del sitio (una consulta por build).
 * En desarrollo consulta cada vez, para ver al recargar lo que se publica en el Studio.
 */
export function enCache<T>(cargar: () => Promise<T>): () => Promise<T> {
  let promesa: Promise<T> | undefined;
  return () => {
    if (import.meta.env.DEV) return cargar();
    return (promesa ??= cargar());
  };
}
