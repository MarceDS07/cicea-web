/**
 * Proyecto de Sanity. El ID no es secreto (también lo usa el sitio para leer el contenido público).
 * Se define en `.env` (ver `.env.example`) con SANITY_STUDIO_PROJECT_ID.
 */
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "sin-proyecto";
export const dataset = process.env.SANITY_STUDIO_DATASET || "production";
