/**
 * Texto enriquecido de Sanity (Portable Text) → HTML. Cubre lo que permite el Studio en `cuerpo`:
 * párrafos, títulos, citas, listas, negrita, cursiva, enlaces, imágenes y videos.
 * Los enlaces internos ("/evaluacion-desarrollo/…") se pasan a la ruta del sitio en el idioma de la página.
 */
import type { Bloque } from "~/datos/evaluacion-desarrollo";
import { imagenUrl } from "~/datos/cicea";
import { rutaInterna, type Lang } from "~/i18n/ui";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function spans(b: Bloque, lang: Lang) {
  const defs = new Map((b.markDefs ?? []).map((d) => [d._key, d]));
  return (b.children ?? [])
    .map((c) => {
      let html = esc(c.text).replace(/\n/g, "<br>");
      for (const m of c.marks ?? []) {
        if (m === "strong") html = `<strong>${html}</strong>`;
        else if (m === "em") html = `<em>${html}</em>`;
        else if (m === "code") html = `<code>${html}</code>`;
        else {
          const href = defs.get(m)?.href;
          if (!href) continue;
          const externo = /^https?:/.test(href);
          html = `<a href="${esc(rutaInterna(href, lang))}"${externo ? ' rel="noopener"' : ""}>${html}</a>`;
        }
      }
      return html;
    })
    .join("");
}

function video(url: string, titulo?: string) {
  const yt = url.match(/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (!yt) return `<p><a href="${esc(url)}" rel="noopener">${esc(titulo ?? url)}</a></p>`;
  return `<figure class="rt-video"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(titulo ?? "Video")}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></figure>`;
}

export function aHtml(bloques: Bloque[] = [], lang: Lang): string {
  const out: string[] = [];
  /** Listas abiertas: [tipo, nivel] */
  const pila: ["ul" | "ol", number][] = [];
  const cerrarHasta = (nivel: number) => {
    while (pila.length && pila[pila.length - 1][1] > nivel) out.push(`</li></${pila.pop()![0]}>`);
  };
  for (const b of bloques) {
    if (b._type === "block" && b.listItem) {
      const tag = b.listItem === "number" ? "ol" : "ul";
      const nivel = b.level ?? 1;
      cerrarHasta(nivel);
      const tope = pila[pila.length - 1];
      if (tope && tope[1] === nivel && tope[0] !== tag) cerrarHasta(nivel - 1);
      const actual = pila[pila.length - 1];
      if (!actual || actual[1] < nivel) {
        out.push(`<${tag}>`);
        pila.push([tag, nivel]);
      } else out.push("</li>");
      out.push(`<li>${spans(b, lang)}`);
      continue;
    }
    cerrarHasta(0);
    if (b._type === "block") {
      const t = spans(b, lang);
      if (!t.trim()) continue;
      const tag = b.style === "h2" ? "h2" : b.style === "h3" ? "h3" : b.style === "h4" ? "h4" : b.style === "blockquote" ? "blockquote" : "p";
      out.push(`<${tag}>${t}</${tag}>`);
    } else if (b._type === "imagenConTexto" && b.asset?.url) {
      const src = imagenUrl(b.asset.url, 1200);
      out.push(
        `<figure class="rt-img"><img src="${src}" alt="${esc(b.alt ?? "")}" loading="lazy">${b.leyenda ? `<figcaption>${esc(b.leyenda)}</figcaption>` : ""}</figure>`,
      );
    } else if (b._type === "video" && b.url) out.push(video(b.url, b.titulo));
  }
  cerrarHasta(0);
  return out.join("\n");
}

/* ───────────── Para armar las páginas en bloques (CuerpoSecciones) ───────────── */

/** Texto plano de un bloque */
export const textoDe = (b: Bloque) => (b.children ?? []).map((c) => c.text).join("").trim();

/** Imagen o video: va al costado del texto */
export const esMedio = (b: Bloque) => b._type === "imagenConTexto" || b._type === "video";

export interface Parte {
  titulo?: string;
  bloques: Bloque[];
}

/** Corta un cuerpo en partes por un estilo de título ("h2", "h3"…); lo de antes del primero va sin título */
export function partir(bloques: Bloque[], estilo: string): Parte[] {
  const partes: Parte[] = [{ bloques: [] }];
  for (const b of bloques) {
    if (b._type === "block" && b.style === estilo && !b.listItem) partes.push({ titulo: textoDe(b), bloques: [] });
    else partes[partes.length - 1].bloques.push(b);
  }
  return partes.filter((p) => p.bloques.length > 0);
}

/** Título más alto que tiene el cuerpo (para cortarlo en secciones) */
export const nivelMayor = (bloques: Bloque[]) =>
  ["h2", "h3", "h4"].find((h) => bloques.some((b) => b._type === "block" && b.style === h && !b.listItem));

export interface Enlace {
  texto: string;
  href: string;
  tipo: "pdf" | "video" | "documento" | "web";
}

const tipoDe = (href: string): Enlace["tipo"] =>
  /youtu\.?be|vimeo/.test(href) ? "video"
  : /\.pdf($|\?)/i.test(href) ? "pdf"
  : /\.(docx?|pptx?|xlsx?)($|\?)/i.test(href) || /cdn\.sanity\.io\/files/.test(href) ? "documento"
  : "web";

/** Ítem de lista que es solo un enlace (una descarga, un video…) */
function enlaceDeItem(b: Bloque): Enlace | undefined {
  if (b._type !== "block" || !b.listItem) return undefined;
  const hrefs = (b.markDefs ?? []).filter((d) => d.href && (b.children ?? []).some((c) => c.marks?.includes(d._key)));
  if (hrefs.length !== 1) return undefined;
  const enlazado = (b.children ?? []).filter((c) => c.marks?.includes(hrefs[0]._key)).map((c) => c.text).join("");
  const todo = textoDe(b);
  // El enlace tiene que ser casi todo el ítem (no una cita con un DOI al final)
  if (enlazado.trim().length < todo.length * 0.6) return undefined;
  return { texto: todo, href: hrefs[0].href!, tipo: tipoDe(hrefs[0].href!) };
}

/** Separa una lista de enlaces (3 o más ítems que son solo un enlace) del resto del texto */
export function separarEnlaces(bloques: Bloque[]): { resto: Bloque[]; enlaces: Enlace[] } {
  const items = bloques.filter((b) => b._type === "block" && b.listItem);
  const enlaces = items.map(enlaceDeItem);
  if (items.length < 3 || enlaces.some((e) => !e)) return { resto: bloques, enlaces: [] };
  return { resto: bloques.filter((b) => !(b._type === "block" && b.listItem)), enlaces: enlaces as Enlace[] };
}

/** Clave para comparar títulos ("Desarrollo Cognitivo" ≈ "Desarrollo cognitivo (Dimensión C)") */
export const normal = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
