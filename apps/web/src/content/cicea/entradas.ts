/**
 * Entradas del sitio actual de CICEA: artículos del blog, actividades y cursos.
 * Cada una es un Markdown en `./entradas/` con su frontmatter; las imágenes están en
 * `public/media/cicea/entradas/<slug>/`. Importadas el 8 dic. 2026 desde la API de WordPress.
 * Se omitió un borrador vacío de 2026 que repetía el título de un artículo de 2024.
 */
import type { MarkdownInstance } from "astro";

export type TipoEntrada = "blog" | "actividad" | "formacion";

export interface FrontmatterEntrada {
  titulo: string;
  fecha: string; // ISO
  tipo: TipoEntrada;
  portada?: string;
  /** Dirección de la entrada en el sitio actual */
  fuente: string;
}

export interface Entrada extends FrontmatterEntrada {
  slug: string;
  Content: MarkdownInstance<FrontmatterEntrada>["Content"];
}

const modulos = import.meta.glob<MarkdownInstance<FrontmatterEntrada>>("./entradas/*.md", { eager: true });

/** De la más reciente a la más antigua */
export const entradas: Entrada[] = Object.entries(modulos)
  .map(([ruta, m]) => ({ ...m.frontmatter, slug: ruta.split("/").pop()!.replace(/\.md$/, ""), Content: m.Content }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha));

export const entradasDe = (tipo: TipoEntrada) => entradas.filter((e) => e.tipo === tipo);
