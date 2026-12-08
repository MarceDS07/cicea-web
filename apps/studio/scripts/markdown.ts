/**
 * Markdown simple (el que generó la importación del sitio de WordPress) → Portable Text.
 * Soporta párrafos, títulos, listas, citas, imágenes, negrita, cursiva, enlaces y saltos de línea.
 */
import { randomUUID } from "node:crypto";

const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

export type Bloque = Record<string, unknown> & { _type: string; _key: string };
type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type MarkDef = { _type: "link"; _key: string; href: string };

/** Texto con **negrita**, *cursiva* y [enlaces](url) → spans + markDefs */
function inline(texto: string): { children: Span[]; markDefs: MarkDef[] } {
  const children: Span[] = [];
  const markDefs: MarkDef[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let ultimo = 0;
  const push = (text: string, marks: string[]) => text && children.push({ _type: "span", _key: key(), text, marks });
  for (const m of texto.matchAll(re)) {
    push(texto.slice(ultimo, m.index), []);
    if (m[1] !== undefined) {
      const def: MarkDef = { _type: "link", _key: key(), href: m[2] };
      markDefs.push(def);
      // dentro del enlace puede haber negrita o cursiva
      const interno = m[1].replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1");
      push(interno, [def._key]);
    } else if (m[3] !== undefined) push(m[3], ["strong"]);
    else if (m[4] !== undefined) push(m[4], ["em"]);
    ultimo = m.index! + m[0].length;
  }
  push(texto.slice(ultimo), []);
  if (!children.length) children.push({ _type: "span", _key: key(), text: "", marks: [] });
  return { children, markDefs };
}

const bloque = (texto: string, style = "normal", extra: Record<string, unknown> = {}): Bloque => ({
  _type: "block",
  _key: key(),
  style,
  ...inline(texto.replace(/ {2}\n/g, "\n")),
  ...extra,
});

/**
 * @param subirImagen recibe la ruta pública (/media/...) y devuelve el _id del asset en Sanity
 */
export async function markdownAPortableText(md: string, subirImagen: (ruta: string) => Promise<string | null>): Promise<Bloque[]> {
  const salida: Bloque[] = [];
  for (const parrafo of md.split(/\n{2,}/)) {
    const p = parrafo.trim();
    if (!p) continue;
    const img = p.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) {
      const ref = await subirImagen(img[2]);
      if (ref) salida.push({ _type: "imagenConTexto", _key: key(), asset: { _type: "reference", _ref: ref }, ...(img[1] ? { alt: img[1] } : {}) });
      continue;
    }
    const titulo = p.match(/^(#{2,6}) (.+)$/s);
    if (titulo) {
      const nivel = Math.min(titulo[1].length, 4);
      salida.push(bloque(titulo[2].trim(), `h${nivel}`));
      continue;
    }
    if (/^> /.test(p)) {
      salida.push(bloque(p.replace(/^> ?/gm, ""), "blockquote"));
      continue;
    }
    const lineas = p.split("\n");
    if (lineas.every((l) => /^[-*] /.test(l))) {
      for (const l of lineas) salida.push(bloque(l.replace(/^[-*] /, ""), "normal", { listItem: "bullet", level: 1 }));
      continue;
    }
    salida.push(bloque(p));
  }
  return salida;
}

/** Frontmatter YAML simple (clave: "valor" en JSON) + cuerpo */
export function leerFrontmatter(archivo: string): { datos: Record<string, string>; cuerpo: string } {
  const m = archivo.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { datos: {}, cuerpo: archivo };
  const datos: Record<string, string> = {};
  for (const linea of m[1].split("\n")) {
    const kv = linea.match(/^(\w+):\s*(.*)$/);
    if (kv) datos[kv[1]] = kv[2].startsWith('"') ? JSON.parse(kv[2]) : kv[2];
  }
  return { datos, cuerpo: m[2].trim() };
}
