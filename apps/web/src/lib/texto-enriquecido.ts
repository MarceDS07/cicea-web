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
