/**
 * Módulo INDI: importa a Sanity el sitio del Inventario de Desarrollo Infantil (https://indi.ei.udelar.edu.uy/),
 * que pasa a ser el sitio de la línea Evaluación del desarrollo dentro del sitio de CICEA.
 *
 * Lee el sitio en vivo (mapa del sitio + HTML de cada página), convierte el contenido a texto enriquecido de Sanity
 * y sube imágenes y documentos (PDF, presentaciones) como archivos de Sanity, para no depender del servidor del INDI.
 *
 *   páginas      → `pagina` (Sobre INDI, dimensiones, historia, implementación, DPE, preguntas frecuentes, Recursos,
 *                  Familias, Programa FODI, términos de la app FODI)
 *   noticias     → `entrada` tipo "noticia"; Blog docente → `entrada` tipo "blog"
 *   proyectos    → `proyecto`
 *   publicaciones→ `publicacion` (si ya existe en Sanity, solo se le suma el grupo)
 *   equipo       → integrantes anteriores (alumni), colaboradores (externo) y estudiantes; el equipo actual
 *                  no se toca (lo decide el listado de integrantes del centro)
 *   colaboradores→ `institucion`
 *   portada      → campos "Sitio propio" de la línea
 *
 * Se puede repetir: ids fijos, pero PISA lo editado en el Studio para estos documentos.
 */
import { createRequire } from "node:module";
import type { HTMLElement as Nodo } from "node-html-parser";
import { agregar, clavePersona, id, k, L, LL, slug, slugify, type Contexto, type Doc } from "./comun";

const require = createRequire(import.meta.url);
const { parse, NodeType } = require("node-html-parser") as typeof import("node-html-parser");

export const GRUPO = "evaluacion-desarrollo";
const SITIO = "https://indi.ei.udelar.edu.uy";
const BASE = "/evaluacion-desarrollo";

/* ───────────── Qué se importa y adónde va ───────────── */

type Seccion = "sobre" | "dimension" | "proyectos" | "recursos" | "familias" | "otra";
const RUTA_SECCION: Record<Seccion, string> = {
  sobre: `${BASE}/sobre-indi`,
  dimension: `${BASE}/sobre-indi`,
  proyectos: `${BASE}/investigacion`,
  recursos: `${BASE}/recursos`,
  familias: `${BASE}/recursos`,
  otra: `${BASE}/paginas`,
};

interface PaginaIndi {
  /** Ruta en el sitio del INDI */
  origen: string;
  slug: string;
  seccion: Seccion;
  orden: number;
  principal?: boolean;
  /** Versión en inglés (otra página del INDI) */
  en?: string;
}

const PAGINAS: PaginaIndi[] = [
  { origen: "/sobre-indi/", slug: "sobre-indi", seccion: "sobre", orden: 0, principal: true, en: "/en/" },
  { origen: "/historia-del-indi/", slug: "historia-del-indi", seccion: "sobre", orden: 1 },
  { origen: "/implementacion/", slug: "implementacion", seccion: "sobre", orden: 2 },
  { origen: "/indi-en-primero/", slug: "indi-en-primero", seccion: "sobre", orden: 3 },
  { origen: "/dpe/", slug: "dpe", seccion: "sobre", orden: 4 },
  { origen: "/calidad-de-ambientes/", slug: "calidad-de-ambientes", seccion: "sobre", orden: 5 },
  { origen: "/preguntas-frecuentes/", slug: "preguntas-frecuentes", seccion: "sobre", orden: 6 },
  { origen: "/sobre-indi/desarrollo-cognitivo-dimension-c/", slug: "desarrollo-cognitivo", seccion: "dimension", orden: 1 },
  { origen: "/sobre-indi/desarrollo-motor-dimension-m/", slug: "desarrollo-motor", seccion: "dimension", orden: 2 },
  { origen: "/sobre-indi/desarrollo-socioemocional-dimension-s/", slug: "desarrollo-socioemocional", seccion: "dimension", orden: 3 },
  { origen: "/sobre-indi/disposicion-para-el-aprendizaje-dimension-d/", slug: "disposicion-para-el-aprendizaje", seccion: "dimension", orden: 4 },
  { origen: "/programa-fodi/", slug: "programa-fodi", seccion: "proyectos", orden: 1 },
  { origen: "/recursos/", slug: "recursos", seccion: "recursos", orden: 0, principal: true },
  { origen: "/somos-familia/", slug: "somos-familia", seccion: "familias", orden: 0, principal: true },
  { origen: "/dpe-somos-familia/", slug: "dpe-informacion-para-familias", seccion: "familias", orden: 1 },
  { origen: "/estimular-dpe-en-casa/", slug: "estimular-dpe-en-casa", seccion: "familias", orden: 2 },
  { origen: "/programa-fodi-acompanamiento-para-las-familias/", slug: "programa-fodi-para-familias", seccion: "familias", orden: 3 },
  { origen: "/preguntas-frecuentes-somos-familia/", slug: "preguntas-frecuentes-familias", seccion: "familias", orden: 4 },
  // Entradas del blog que en realidad son páginas legales de la app FODI (pueden estar enlazadas desde la app)
  { origen: "/2026/11/12/terminos-y-condiciones-fodi-app-1/", slug: "terminos-y-condiciones-fodi-app", seccion: "otra", orden: 1 },
  { origen: "/2026/11/12/terminos-y-condiciones-fodi-app-2/", slug: "terminos-y-condiciones-fodi-app-2", seccion: "otra", orden: 2 },
];

/** Páginas del INDI que se reemplazan por secciones del sitio nuevo (para reescribir sus enlaces) */
const RUTAS_FIJAS: Record<string, string> = {
  "/": `${BASE}/`,
  "/proyectos/": `${BASE}/investigacion/#proyectos`,
  "/equipo/": `${BASE}/equipo/`,
  "/colaboradores/": `${BASE}/equipo/#instituciones`,
  "/publicaciones/": `${BASE}/investigacion/#publicaciones`,
  "/publicaciones2/": `${BASE}/investigacion/#publicaciones`,
  "/noticias/": `${BASE}/novedades/`,
  "/blog-docente/": `${BASE}/novedades/#blog`,
  "/contacto/": `${BASE}/equipo/#contacto`,
  "/contacto-familias/": `${BASE}/equipo/#contacto`,
  "/soy-docente/": `${BASE}/recursos/`,
  "/soy-investigador/": `${BASE}/investigacion/#publicaciones`,
  "/en/": `/en/developmental-assessment/about-indi/`,
};

/** Rutas que no se importan: listados, ejemplos de WordPress, formularios y páginas de navegación */
const OMITIDAS = new Set([
  "/", "/pagina-ejemplo/", "/publicaciones/", "/publicaciones2/", "/colaboradores/", "/noticias/", "/contacto/", "/en/",
  "/equipo/", "/blog-docente/", "/proyectos/", "/soy-docente/", "/soy-investigador/", "/contacto-familias/", "/2025/03/21/hola-mundo/",
]);

/* ───────────── Lectura del sitio ───────────── */

const html = new Map<string, Nodo>();
async function leer(ruta: string): Promise<Nodo> {
  if (html.has(ruta)) return html.get(ruta)!;
  const r = await fetch(SITIO + ruta, { headers: { "User-Agent": "Mozilla/5.0 (migracion CICEA)" } });
  if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
  const raiz = parse(await r.text());
  html.set(ruta, raiz);
  await new Promise((ok) => setTimeout(ok, 150));
  return raiz;
}

async function mapa(nombre: string) {
  const r = await fetch(`${SITIO}/${nombre}.xml`);
  const xml = await r.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

const limpiar = (s: string) => s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
const decodificar = (s: string) =>
  s.replace(/&#0?38;|&amp;/g, "&").replace(/&#8211;/g, "–").replace(/&#8217;/g, "’").replace(/&hellip;|&#8230;/g, "…").replace(/&nbsp;/g, " ");
const tituloDe = (raiz: Nodo) => limpiar(decodificar(raiz.querySelector("title")?.text ?? "")).replace(/\s+[–-]\s+INDI$/, "");
const ruta = (url: string) => {
  try {
    const u = new URL(decodificar(url), SITIO);
    if (u.hostname !== new URL(SITIO).hostname) return undefined;
    let p = u.pathname;
    if (!p.endsWith("/") && !/\.[a-z0-9]{2,4}$/i.test(p)) p += "/";
    return p;
  } catch {
    return undefined;
  }
};

/* ───────────── Archivos: imágenes y documentos a Sanity ───────────── */

const subidos = new Map<string, { _id: string; url: string } | null>();
const fallas: string[] = [];

async function subirUrl(ctx: Contexto, url: string, tipo: "image" | "file") {
  url = decodificar(url);
  if (subidos.has(url)) return subidos.get(url)!;
  let res: { _id: string; url: string } | null = null;
  // De una miniatura de WordPress (foto-300x200.jpg) se prueba primero el original
  const candidatos = tipo === "image" ? [url.replace(/-\d+x\d+(\.[a-z]+)$/i, "$1"), url] : [url];
  for (const c of [...new Set(candidatos)]) {
    const r = await fetch(c, { headers: { "User-Agent": "Mozilla/5.0 (migracion CICEA)" } }).catch(() => undefined);
    if (!r?.ok) continue;
    const nombre = decodeURIComponent(new URL(c).pathname.split("/").pop() ?? "archivo");
    if (ctx.prueba) res = { _id: `${tipo}-prueba-${slugify(nombre)}`, url: c };
    else {
      const buf = Buffer.from(await r.arrayBuffer());
      const a = await ctx.client.assets.upload(tipo, buf, { filename: nombre });
      res = { _id: a._id, url: a.url };
    }
    break;
  }
  if (!res) fallas.push(url);
  subidos.set(url, res);
  return res;
}

const DOCUMENTO = /\.(pdf|docx?|pptx?|xlsx?)$/i;
const IMAGEN = /\.(jpe?g|png|gif|webp)$/i;

/** Dirección de un enlace en el sitio nuevo: rutas internas reescritas, archivos del INDI subidos a Sanity */
async function destino(ctx: Contexto, href: string | undefined, rutasPaginas: Map<string, string>, rutasEntradas: Map<string, string>) {
  if (!href) return undefined;
  href = decodificar(href.trim());
  if (!href || href.startsWith("#") || href.startsWith("javascript:")) return undefined;
  if (/^(mailto|tel):/i.test(href)) return href;
  // Correos cargados sin "mailto:" (a veces con una barra delante)
  if (/^\/?[\w.+-]+@[\w-]+\.[\w.]+$/.test(href)) return `mailto:${href.replace(/^\//, "")}`;
  const p = ruta(href);
  if (p === undefined) return href.startsWith("http") ? href : undefined;
  if (p.startsWith("/wp-content/uploads/")) {
    const a = await subirUrl(ctx, new URL(href, SITIO).href, DOCUMENTO.test(p) ? "file" : IMAGEN.test(p) ? "image" : "file");
    return a?.url ?? new URL(href, SITIO).href;
  }
  const hash = new URL(href, SITIO).hash;
  const nueva = rutasPaginas.get(p) ?? rutasEntradas.get(p) ?? RUTAS_FIJAS[p];
  if (nueva) return nueva + (nueva.includes("#") ? "" : hash);
  console.warn(`  ? enlace del INDI sin equivalente: ${p}`);
  return new URL(href, SITIO).href;
}

/* ───────────── HTML → texto enriquecido de Sanity ───────────── */

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type Bloque = Record<string, unknown> & { _type: string; _key: string };

class Conversor {
  bloques: Bloque[] = [];
  /** Textos ya volcados: Elementor repite secciones (versión de escritorio y de celular) */
  vistos = new Set<string>();
  constructor(
    private ctx: Contexto,
    private rutasPaginas: Map<string, string>,
    private rutasEntradas: Map<string, string>,
  ) {}

  private norm = (s: string) => limpiar(s).toLowerCase().replace(/[^a-záéíóúñü0-9]+/g, " ").trim();
  private repetido(texto: string) {
    const n = this.norm(texto);
    if (n.length < 40) return false;
    if (this.vistos.has(n)) return true;
    for (const v of this.vistos) if (v.length > n.length && v.includes(n)) return true;
    return false;
  }
  private marcar(texto: string) {
    const n = this.norm(texto);
    if (n.length >= 40) this.vistos.add(n);
  }

  /** Spans de un nodo en línea, con negritas, cursivas y enlaces */
  private async spans(nodo: Nodo, marks: string[], defs: Bloque[]): Promise<Span[]> {
    const out: Span[] = [];
    for (const n of nodo.childNodes) {
      if (n.nodeType === NodeType.TEXT_NODE) {
        const t = decodificar(n.rawText).replace(/\s+/g, " ");
        if (t) out.push({ _type: "span", _key: k(), text: t, marks });
        continue;
      }
      if (n.nodeType !== NodeType.ELEMENT_NODE) continue;
      const el = n as Nodo;
      const tag = el.rawTagName?.toLowerCase();
      if (tag === "br") out.push({ _type: "span", _key: k(), text: "\n", marks });
      else if (tag === "strong" || tag === "b") out.push(...(await this.spans(el, [...marks, "strong"], defs)));
      else if (tag === "em" || tag === "i") out.push(...(await this.spans(el, [...marks, "em"], defs)));
      else if (tag === "a") {
        const href = await destino(this.ctx, el.getAttribute("href"), this.rutasPaginas, this.rutasEntradas);
        if (href) {
          const key = k();
          defs.push({ _type: "link", _key: key, href });
          out.push(...(await this.spans(el, [...marks, key], defs)));
        } else out.push(...(await this.spans(el, marks, defs)));
      } else if (tag === "span" && /font-weight:\s*(bold|[6-9]00)/.test(el.getAttribute("style") ?? "")) {
        out.push(...(await this.spans(el, [...marks, "strong"], defs)));
      } else if (!["script", "style", "svg", "img", "iframe"].includes(tag)) out.push(...(await this.spans(el, marks, defs)));
    }
    return out;
  }

  /** Agrega un bloque de texto (párrafo, título o ítem de lista) */
  async texto(nodo: Nodo, estilo = "normal", lista?: { tipo: "bullet" | "number"; nivel: number }) {
    const defs: Bloque[] = [];
    const children = await this.spans(nodo, [], defs);
    // Recorta espacios en los extremos y une spans vacíos
    while (children.length && !children[0].text.trim()) children.shift();
    while (children.length && !children[children.length - 1].text.trim()) children.pop();
    if (!children.length) return;
    children[0].text = children[0].text.replace(/^\s+/, "");
    children[children.length - 1].text = children[children.length - 1].text.replace(/\s+$/, "");
    const plano = children.map((c) => c.text).join("");
    if (!plano.trim() || this.repetido(plano)) return;
    this.marcar(plano);
    const usados = new Set(children.flatMap((c) => c.marks));
    this.bloques.push({
      _type: "block",
      _key: k(),
      style: estilo,
      markDefs: defs.filter((d) => usados.has(d._key)),
      children,
      ...(lista ? { listItem: lista.tipo, level: lista.nivel } : {}),
    });
  }

  async imagen(src: string | undefined, alt?: string, leyenda?: string) {
    if (!src || src.startsWith("data:")) return;
    const a = await subirUrl(this.ctx, new URL(src, SITIO).href, "image");
    if (!a) return;
    if (this.bloques.some((b) => b._type === "imagenConTexto" && (b.asset as { _ref: string })._ref === a._id)) return;
    this.bloques.push({
      _type: "imagenConTexto",
      _key: k(),
      asset: { _type: "reference", _ref: a._id },
      ...(alt ? { alt } : {}),
      ...(leyenda ? { leyenda } : {}),
    });
  }

  video(url: string | undefined) {
    if (!url) return;
    url = decodificar(url).replace(/\\\//g, "/");
    const yt = url.match(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/);
    const limpio = yt ? `https://www.youtube.com/watch?v=${yt[1]}` : url.split("?")[0];
    if (this.bloques.some((b) => b._type === "video" && b.url === limpio)) return;
    this.bloques.push({ _type: "video", _key: k(), url: limpio });
  }

  async enlaceSuelto(texto: string, href: string | undefined) {
    const url = await destino(this.ctx, href, this.rutasPaginas, this.rutasEntradas);
    texto = limpiar(texto);
    if (!url || !texto) return;
    const key = k();
    this.bloques.push({ _type: "block", _key: k(), style: "normal", markDefs: [{ _type: "link", _key: key, href: url }], children: [{ _type: "span", _key: k(), text: texto, marks: [key] }] });
  }

  /** HTML de contenido (párrafos, títulos, listas, imágenes, embebidos) */
  async contenido(nodo: Nodo, nivelLista = 0): Promise<void> {
    for (const n of nodo.childNodes) {
      if (n.nodeType === NodeType.TEXT_NODE) {
        if (limpiar(n.rawText)) await this.texto(parse(`<p>${n.rawText}</p>`).querySelector("p")!);
        continue;
      }
      if (n.nodeType !== NodeType.ELEMENT_NODE) continue;
      const el = n as Nodo;
      const tag = el.rawTagName?.toLowerCase();
      const cls = el.getAttribute("class") ?? "";
      if (["script", "style", "svg", "form", "noscript", "button", "input"].includes(tag)) continue;
      if (/^h[1-6]$/.test(tag)) await this.texto(el, tag === "h1" || tag === "h2" ? "h2" : tag === "h3" ? "h3" : "h4");
      else if (tag === "p") {
        // Párrafo con una imagen dentro (WordPress)
        for (const img of el.querySelectorAll("img")) await this.imagen(img.getAttribute("data-src") ?? img.getAttribute("src"), img.getAttribute("alt") || undefined);
        await this.texto(el);
      } else if (tag === "blockquote") await this.texto(el, "blockquote");
      else if (tag === "ul" || tag === "ol") {
        for (const li of el.childNodes.filter((x) => (x as Nodo).rawTagName?.toLowerCase() === "li") as Nodo[]) {
          const sub = li.childNodes.filter((x) => ["ul", "ol"].includes((x as Nodo).rawTagName?.toLowerCase())) as Nodo[];
          sub.forEach((s) => s.remove());
          await this.texto(li, "normal", { tipo: tag === "ol" ? "number" : "bullet", nivel: nivelLista + 1 });
          for (const s of sub) await this.contenido(parse(`<div>${s.outerHTML}</div>`).querySelector("div")!, nivelLista + 1);
        }
      } else if (tag === "img") await this.imagen(el.getAttribute("data-src") ?? el.getAttribute("src"), el.getAttribute("alt") || undefined);
      else if (tag === "figure") {
        const img = el.querySelector("img");
        const iframe = el.querySelector("iframe");
        if (img) await this.imagen(img.getAttribute("data-src") ?? img.getAttribute("src"), img.getAttribute("alt") || undefined, limpiar(el.querySelector("figcaption")?.text ?? "") || undefined);
        else if (iframe) this.video(iframe.getAttribute("src"));
        else if (/wp-block-embed/.test(cls)) this.video(limpiar(el.text));
        else await this.contenido(el, nivelLista);
      } else if (tag === "iframe") this.video(el.getAttribute("src"));
      else if (/wp-block-file/.test(cls)) {
        const a = el.querySelector("a");
        if (a) await this.enlaceSuelto(a.text || "Descargar", a.getAttribute("href"));
      } else if (/wp-block-button/.test(cls) && el.querySelector("a")) {
        for (const a of el.querySelectorAll("a")) await this.enlaceSuelto(a.text, a.getAttribute("href"));
      } else if (tag === "a" && !el.querySelector("p,div,h1,h2,h3,h4,ul")) {
        const img = el.querySelector("img");
        if (img) await this.imagen(img.getAttribute("data-src") ?? img.getAttribute("src"), img.getAttribute("alt") || undefined);
        else await this.enlaceSuelto(el.text, el.getAttribute("href"));
      } else if (tag === "table") {
        // Sin tablas en el sitio del INDI: se vuelca fila por fila
        for (const tr of el.querySelectorAll("tr")) await this.texto(parse(`<p>${tr.querySelectorAll("td,th").map((c) => c.innerHTML).join(" · ")}</p>`).querySelector("p")!);
      } else await this.contenido(el, nivelLista);
    }
  }

  /** Un widget de Elementor */
  async widget(w: Nodo) {
    const tipo = (w.getAttribute("data-widget_type") ?? "").replace(/\.default$/, "");
    const cont = w.querySelector(".elementor-widget-container") ?? w;
    switch (tipo) {
      case "heading": {
        const h = cont.querySelector("h1,h2,h3,h4,h5,h6,p,span,div") ?? cont;
        const tag = h.rawTagName?.toLowerCase();
        if (limpiar(h.text).length > 160) return; // títulos que repiten un párrafo (versión de celular)
        if (/^índice$/i.test(limpiar(h.text))) return; // índice de saltos dentro de la página: no hace falta
        await this.texto(h, tag === "h3" ? "h3" : tag === "h4" || tag === "h5" || tag === "h6" ? "h4" : "h2");
        return;
      }
      case "text-editor":
      case "theme-post-content":
        return this.contenido(cont);
      case "image": {
        const img = cont.querySelector("img");
        const a = cont.querySelector("a");
        await this.imagen(img?.getAttribute("data-src") ?? img?.getAttribute("src"), img?.getAttribute("alt") || undefined, limpiar(cont.querySelector("figcaption")?.text ?? "") || undefined);
        // Imagen que lleva a un documento
        if (a && DOCUMENTO.test(a.getAttribute("href") ?? "")) await this.enlaceSuelto("Descargar", a.getAttribute("href"));
        return;
      }
      case "button": {
        const a = cont.querySelector("a");
        if (a) await this.enlaceSuelto(cont.querySelector(".elementor-button-text")?.text ?? a.text, a.getAttribute("href"));
        return;
      }
      case "icon-list": {
        for (const li of cont.querySelectorAll("li")) {
          const a = li.querySelector("a");
          const t = li.querySelector(".elementor-icon-list-text") ?? li;
          const p = a ? parse(`<li><a href="${a.getAttribute("href")}">${t.innerHTML}</a></li>`).querySelector("li")! : t;
          await this.texto(p, "normal", { tipo: "bullet", nivel: 1 });
        }
        return;
      }
      case "flip-box": {
        const front = cont.querySelector(".elementor-flip-box__front");
        const back = cont.querySelector(".elementor-flip-box__back");
        const titulo = front?.querySelector(".elementor-flip-box__layer__title");
        if (titulo) await this.texto(titulo, "h3");
        const desc = back?.querySelector(".elementor-flip-box__layer__description");
        if (desc) await this.texto(desc);
        const a = back?.querySelector("a");
        if (a) await this.enlaceSuelto(limpiar(a.text) || "Ver más", a.getAttribute("href"));
        return;
      }
      case "toggle":
      case "accordion":
        for (const item of cont.querySelectorAll(".elementor-toggle-item, .elementor-accordion-item")) {
          await this.item(item.querySelector(".elementor-tab-title"), item.querySelector(".elementor-tab-content"));
        }
        return;
      case "nested-accordion":
        for (const d of cont.querySelectorAll("details.e-n-accordion-item")) {
          const region = d.childNodes.find((x) => (x as Nodo).rawTagName?.toLowerCase() === "div") as Nodo | undefined;
          await this.item(d.querySelector(".e-n-accordion-item-title-text") ?? d.querySelector("summary"), region, true);
        }
        return;
      case "eael-adv-tabs": {
        const titulos = cont.querySelectorAll(".eael-tabs-nav li");
        const contenidos = cont.querySelectorAll(".eael-tab-content-item");
        for (let i = 0; i < contenidos.length; i++) await this.item(titulos[i] ?? null, contenidos[i]);
        return;
      }
      case "eael-adv-accordion":
        for (const item of cont.querySelectorAll(".eael-accordion-list")) {
          await this.item(item.querySelector(".eael-accordion-tab-title") ?? item.querySelector(".eael-accordion-header"), item.querySelector(".eael-accordion-content"));
        }
        return;
      case "video": {
        const datos = w.getAttribute("data-settings");
        if (datos) {
          const s = JSON.parse(decodificar(datos)) as Record<string, string>;
          this.video(s.youtube_url ?? s.vimeo_url ?? s.external_url?.toString());
        }
        return;
      }
      case "icon":
      case "spacer":
      case "divider":
      case "posts":
      case "posts.classic":
      case "posts.cards":
      case "slides":
      case "form":
      case "nav-menu":
      case "search":
      case "social-icons":
        return;
      default:
        return this.contenido(cont);
    }
  }

  /** Ítem de acordeón o pestaña: el título va solo si su contenido no estaba repetido */
  private async item(titulo: Nodo | null | undefined, contenido: Nodo | null | undefined, anidado = false) {
    if (!contenido) return;
    const antes = this.bloques.length;
    if (titulo) await this.texto(titulo, "h3");
    const conTitulo = this.bloques.length;
    if (anidado) await this.recorrer(contenido);
    else await this.contenido(contenido);
    if (this.bloques.length === conTitulo) this.bloques.length = antes; // contenido repetido: fuera el título
  }

  /** Recorre un contenedor de Elementor, widget por widget, sin entrar dos veces al mismo */
  async recorrer(nodo: Nodo) {
    for (const n of nodo.childNodes) {
      if (n.nodeType !== NodeType.ELEMENT_NODE) continue;
      const el = n as Nodo;
      if ((el.getAttribute("class") ?? "").split(/\s+/).includes("elementor-widget")) await this.widget(el);
      else await this.recorrer(el);
    }
  }
}

/** Primer párrafo del cuerpo, para resúmenes */
const resumenDe = (bloques: Bloque[], largo = 240) => {
  const p = bloques.find((b) => b._type === "block" && b.style === "normal" && !b.listItem && (b.children as Span[]).map((c) => c.text).join("").length > 60);
  if (!p) return undefined;
  const t = limpiar((p.children as Span[]).map((c) => c.text).join(""));
  return t.length <= largo ? t : `${t.slice(0, t.lastIndexOf(" ", largo))}…`;
};

/** Quita del cuerpo el título de la página si es lo primero */
const sinTituloRepetido = (bloques: Bloque[], titulo: string) => {
  const primero = bloques.find((b) => b._type === "block");
  if (primero && /^h[2-4]$/.test(primero.style as string) && limpiar((primero.children as Span[]).map((c) => c.text).join("")).toLowerCase() === titulo.toLowerCase()) {
    return bloques.filter((b) => b !== primero);
  }
  return bloques;
};

/* ───────────── Módulo ───────────── */

interface PublicacionSanity extends Doc {
  cita?: string;
  titulo?: string;
  grupos?: string[];
}
interface PersonaSanity extends Doc {
  nombre: string;
  participaciones?: { _key: string; _type?: string; grupo: string; categoria: string; orden?: number }[];
  notaInterna?: string;
}

export async function migrarIndi(ctx: Contexto) {
  console.log("INDI (Evaluación del desarrollo)…");
  const paginasMapa = await mapa("wp-sitemap-posts-page-1");
  const entradasMapa = await mapa("wp-sitemap-posts-post-1");

  // Rutas nuevas de cada página y entrada, para reescribir los enlaces internos
  const rutasPaginas = new Map<string, string>();
  for (const p of PAGINAS) rutasPaginas.set(p.origen, p.principal ? `${RUTA_SECCION[p.seccion]}/` : `${RUTA_SECCION[p.seccion]}/${p.slug}/`);
  const esPagina = new Set(PAGINAS.map((p) => p.origen));
  const entradas = entradasMapa.filter((r) => !esPagina.has(r) && !OMITIDAS.has(r));
  const slugEntrada = (r: string) => r.split("/").filter(Boolean).pop()!.replace(/-2$/, "");
  const rutasEntradas = new Map(entradas.map((r) => [r, `${BASE}/novedades/${slugEntrada(r)}/`]));

  const sinCubrir = paginasMapa.filter((r) => !esPagina.has(r) && !OMITIDAS.has(r) && !RUTAS_FIJAS[r]);
  if (sinCubrir.length) console.warn("  ? páginas del INDI sin destino:", sinCubrir);

  /* Páginas */
  for (const p of PAGINAS) {
    const raiz = await leer(p.origen);
    const c = new Conversor(ctx, rutasPaginas, rutasEntradas);
    const elementor = raiz.querySelector('[data-elementor-type="wp-page"]');
    if (elementor) await c.recorrer(elementor);
    else await c.contenido(raiz.querySelector(".page-content") ?? raiz.querySelector("main")!);
    const titulo = tituloDe(raiz);
    let cuerpo = sinTituloRepetido(c.bloques, titulo);
    let cuerpoEn: Bloque[] | undefined;
    if (p.en) {
      const en = new Conversor(ctx, rutasPaginas, rutasEntradas);
      const r = await leer(p.en);
      await en.recorrer(r.querySelector('[data-elementor-type="wp-page"]')!);
      cuerpoEn = en.bloques;
    }
    // Las dimensiones: el texto del reverso de la tarjeta (en Sobre INDI) es su resumen, y su ícono la imagen
    let resumen = resumenDe(cuerpo);
    let imagen: Bloque | undefined;
    if (p.seccion === "dimension") {
      const sobre = await leer("/sobre-indi/");
      const caja = sobre
        .querySelectorAll('[data-widget_type="flip-box.default"]')
        .find((f) => limpiar(f.querySelector(".elementor-flip-box__layer__title")?.text ?? "").toLowerCase() === titulo.replace(/\s*\(.*\)\s*$/, "").toLowerCase().replace(/^dimensión\s+\w+:\s*/, "") || slugify(limpiar(f.querySelector(".elementor-flip-box__layer__title")?.text ?? "")) === p.slug);
      const desc = caja?.querySelector(".elementor-flip-box__layer__description");
      if (desc) resumen = limpiar(desc.text);
      const icono = caja?.querySelector(".elementor-flip-box__front img")?.getAttribute("src");
      const a = icono ? await subirUrl(ctx, icono, "image") : null;
      if (a) imagen = { _type: "imagenConTexto", _key: k(), asset: { _type: "reference", _ref: a._id } };
      if (cuerpo.length === 0 && resumen) cuerpo = [{ _type: "block", _key: k(), style: "normal", markDefs: [], children: [{ _type: "span", _key: k(), text: resumen, marks: [] }] }];
    }
    agregar(ctx, {
      _id: `pagina-indi-${p.slug}`,
      _type: "pagina",
      titulo: L({ es: titulo, ...(p.en ? { en: "About INDI" } : {}) }),
      slug: slug(p.slug),
      grupo: GRUPO,
      seccion: p.seccion,
      principal: p.principal ?? false,
      orden: p.orden,
      resumen: resumen ? LL({ es: resumen }) : undefined,
      imagen: imagen ? (({ _key, ...x }) => x)(imagen) : undefined,
      cuerpo,
      cuerpoEn,
      fuente: SITIO + p.origen,
    });
    console.log(`  página ${p.slug}: ${cuerpo.length} bloques${cuerpoEn ? ` (+${cuerpoEn.length} en inglés)` : ""}`);
  }

  /* Noticias y Blog docente: tipo, portada y resumen salen de los listados por categoría */
  const listado = new Map<string, { tipo: "noticia" | "blog"; portada?: string; resumen?: string }>();
  for (const [cat, tipo] of [["noticias", "noticia"], ["blogdocente", "blog"], ["sin-asignar", "noticia"]] as const) {
    for (let pag = 1; pag < 10; pag++) {
      let raiz: Nodo;
      try {
        raiz = await leer(`/category/${cat}/${pag > 1 ? `page/${pag}/` : ""}`);
      } catch {
        break;
      }
      const arts = raiz.querySelectorAll("article");
      if (!arts.length) break;
      for (const a of arts) {
        const r = ruta(a.querySelector("h2 a, h3 a, a")?.getAttribute("href") ?? "");
        if (!r || listado.has(r)) continue;
        const img = a.querySelector("img");
        const resumen = limpiar(decodificar(a.querySelector("p")?.text ?? "")).replace(/\s*\[…\]$|\s*…$/, "…");
        listado.set(r, { tipo, portada: img?.getAttribute("data-src") ?? img?.getAttribute("src") ?? undefined, resumen: resumen || undefined });
      }
    }
  }
  for (const r of entradas) {
    const raiz = await leer(r);
    const c = new Conversor(ctx, rutasPaginas, rutasEntradas);
    await c.contenido(raiz.querySelector(".page-content") ?? raiz.querySelector("main")!);
    const [, anio, mes, dia] = r.match(/^\/(\d{4})\/(\d{2})\/(\d{2})\//) ?? [];
    const info = listado.get(r);
    const titulo = limpiar(decodificar(raiz.querySelector("h1")?.text ?? tituloDe(raiz)));
    let portada: Record<string, unknown> | undefined;
    const src = info?.portada ?? (c.bloques.find((b) => b._type === "imagenConTexto") ? undefined : undefined);
    if (src) {
      const a = await subirUrl(ctx, src, "image");
      if (a) portada = { _type: "imagenConTexto", asset: { _type: "reference", _ref: a._id } };
    } else {
      const primera = c.bloques.find((b) => b._type === "imagenConTexto");
      if (primera) portada = { _type: "imagenConTexto", asset: primera.asset };
    }
    const s = slugEntrada(r);
    agregar(ctx, {
      _id: `entrada-indi-${s.slice(0, 90).replace(/-$/, "")}`,
      _type: "entrada",
      titulo,
      slug: slug(s),
      tipo: info?.tipo ?? "noticia",
      fecha: `${anio}-${mes}-${dia}`,
      grupos: [GRUPO],
      portada,
      resumen: info?.resumen && !/^\s*$/.test(info.resumen) ? info.resumen : resumenDe(c.bloques),
      cuerpo: c.bloques,
      fuente: SITIO + r,
    });
  }
  console.log(`  entradas: ${entradas.length} (${[...listado.values()].filter((x) => x.tipo === "blog").length} del Blog docente)`);

  /* Proyectos: título, ficha (responsables, financiación) y texto */
  {
    const raiz = await leer("/proyectos/");
    const widgets = raiz.querySelector('[data-elementor-type="wp-page"]')!.querySelectorAll(".elementor-widget");
    type P = { titulo: string; parrafos: string[]; imagenes: string[]; enlaces: { texto: string; url: string }[] };
    const proyectos: P[] = [];
    let actual: P | undefined;
    // Textos ya tomados en el proyecto actual (Elementor repite la ficha como título en la versión de celular)
    let vistos = new Set<string>();
    for (const w of widgets) {
      const tipo = w.getAttribute("data-widget_type");
      const texto = limpiar(decodificar(w.text));
      if (tipo === "heading.default") {
        if (texto === "Proyectos" || /^(Responsables?|Financiaci[oó]n|Financiamiento|Antecedentes)\s*:/i.test(texto) || texto.length > 400) continue;
        actual = { titulo: texto, parrafos: [], imagenes: [], enlaces: [] };
        vistos = new Set();
        proyectos.push(actual);
      } else if (!actual) continue;
      else if (tipo === "text-editor.default") {
        for (const p of w.querySelectorAll("p, li")) {
          const t = limpiar(decodificar(p.text));
          if (t && !vistos.has(t)) {
            vistos.add(t);
            actual.parrafos.push(t);
          }
        }
        if (!w.querySelector("p, li") && texto && !vistos.has(texto)) {
          vistos.add(texto);
          actual.parrafos.push(texto);
        }
      } else if (tipo === "image.default") {
        const src = w.querySelector("img")?.getAttribute("src");
        if (src) actual.imagenes.push(src);
      } else if (tipo === "button.default") {
        const href = await destino(ctx, w.querySelector("a")?.getAttribute("href"), rutasPaginas, rutasEntradas);
        if (href) actual.enlaces.push({ texto: limpiar(w.text) === "Ver más" ? "Programa FODI" : limpiar(w.text), url: href });
      }
    }
    let orden = 10;
    for (const p of proyectos) {
      const campo = (re: RegExp) => {
        const i = p.parrafos.findIndex((x) => re.test(x));
        if (i < 0) return undefined;
        const v = p.parrafos[i].replace(re, "").trim();
        // "Responsables: X Financiación: Y" en un mismo párrafo
        p.parrafos.splice(i, 1, ...p.parrafos[i].split(/(?=(?:Financiaci[oó]n|Financiamiento|Antecedentes|Objetivo|Per[ií]odo):)/).slice(1));
        return v.split(/(?:Financiaci[oó]n|Financiamiento|Antecedentes|Objetivo|Per[ií]odo):/)[0].trim();
      };
      const responsables = campo(/^Responsables?:\s*/i);
      const financiador = campo(/^(?:Financiaci[oó]n|Financiamiento):\s*/i);
      const img = p.imagenes[0] ? await subirUrl(ctx, p.imagenes[0], "image") : null;
      const [resumen, ...resto] = p.parrafos.filter(Boolean);
      agregar(ctx, {
        _id: id("proyecto-indi", p.titulo).slice(0, 100),
        _type: "proyecto",
        titulo: L({ es: p.titulo }),
        slug: slug(slugify(p.titulo)),
        grupo: GRUPO,
        orden: orden++,
        resumen: resumen ? LL({ es: resumen }) : undefined,
        descripcion: resto.map((x) => ({ _key: k(), _type: "textoLargo", es: x })),
        responsables: responsables ? responsables.split(/\s*(?:,| y )\s*/).filter(Boolean) : undefined,
        financiador,
        imagen: img ? { _type: "imagenConTexto", asset: { _type: "reference", _ref: img._id } } : undefined,
        enlaces: p.enlaces.map((e) => ({ _key: k(), _type: "enlace", ...e })),
      });
    }
    console.log(`  proyectos: ${proyectos.length}`);
  }

  /* Publicaciones: por apartado; las que ya están en Sanity solo suman el grupo */
  {
    const raiz = await leer("/publicaciones/");
    const existentes = await ctx.client.fetch<PublicacionSanity[]>(`*[_type == "publicacion" && !(_id in path("drafts.**"))]`);
    const clave = (s = "") => sinMarcas(s).slice(0, 70);
    const tituloCita = (cita: string) => cita.replace(/^.*?\(\s*(?:\d{4}[a-z]?|en prensa)\s*\)\.?\s*/i, "").split(/\.\s/)[0];
    const porClave = new Map<string, PublicacionSanity>();
    for (const e of existentes) {
      const t = e.titulo ?? (e.cita ? tituloCita(e.cita) : "");
      if (t) porClave.set(clave(t), e);
    }
    const TIPOS: [RegExp, string][] = [
      [/^libros?/i, "libro"],
      [/^cap[ií]tulos/i, "capitulo"],
      [/^otros art/i, "articulo"],
      [/^art[ií]culos/i, "articulo"],
      [/^informes/i, "informe"],
      [/^tesis/i, "tesis"],
    ];
    let tipo = "articulo";
    let orden = 0;
    let nuevas = 0;
    let sumadas = 0;
    for (const w of raiz.querySelector('[data-elementor-type="wp-page"]')!.querySelectorAll(".elementor-widget")) {
      const wt = w.getAttribute("data-widget_type");
      if (wt === "heading.default") {
        const t = limpiar(w.text);
        tipo = TIPOS.find(([re]) => re.test(t))?.[1] ?? tipo;
        continue;
      }
      if (wt !== "icon-list.default" && wt !== "text-editor.default") continue;
      const items = wt === "icon-list.default" ? w.querySelectorAll("li") : w.querySelectorAll("p, li");
      for (const li of items) {
        const cita = limpiar(decodificar(li.text));
        if (cita.length < 30) continue;
        const anio = Number(cita.match(/\((\d{4})[a-z]?\)/)?.[1] ?? cita.match(/\b(19|20)\d{2}\b/)?.[0]);
        const enPrensa = /\(en prensa\)/i.test(cita);
        const doi = cita.match(/10\.\d{4,9}\/[^\s]+/)?.[0].replace(/[.,;]$/, "");
        const href = li.querySelector("a")?.getAttribute("href");
        const enlace = doi ? undefined : await destino(ctx, href, rutasPaginas, rutasEntradas);
        const previa = porClave.get(clave(tituloCita(cita)));
        if (previa) {
          if (!previa._id) continue; // repetida en el propio listado del INDI
          if (!(previa.grupos ?? []).includes(GRUPO)) {
            previa.grupos = [...(previa.grupos ?? []), GRUPO];
            agregar(ctx, { ...previa });
            sumadas++;
          }
          continue;
        }
        porClave.set(clave(tituloCita(cita)), { _id: "", _type: "publicacion" });
        agregar(ctx, {
          _id: `publicacion-indi-${slugify(tituloCita(cita)).slice(0, 60)}`,
          _type: "publicacion",
          tipo,
          anio: anio || new Date().getFullYear(),
          grupos: [GRUPO],
          cita: cita.replace(/\s*https?:\/\/doi\.org\/\S+$/, "").trim(),
          doi,
          enlace,
          enPrensa,
          orden: orden++,
        });
        nuevas++;
      }
    }
    console.log(`  publicaciones: ${nuevas} nuevas, ${sumadas} ya estaban (se les sumó la línea)`);
  }

  /* Equipo: integrantes anteriores, colaboradores y estudiantes (el equipo actual no se toca) */
  {
    const raiz = await leer("/equipo/");
    const widgets = raiz.querySelector('[data-elementor-type="wp-page"]')!.querySelectorAll(".elementor-widget");
    const grupos: Record<string, string[]> = { alumni: [], externo: [], estudiante: [], actual: [] };
    let cat = "actual";
    for (const w of widgets) {
      const wt = w.getAttribute("data-widget_type");
      const t = limpiar(w.text);
      if (wt === "heading.default") {
        if (/anteriores/i.test(t)) cat = "alumni";
        else if (/colaboradores/i.test(t)) cat = "externo";
        else if (/estudiantes/i.test(t)) cat = "estudiante";
        else if (cat === "actual" && !/equipo actual/i.test(t)) grupos.actual.push(t.replace(/^((Dr|Dra|Mag|Lic)\.\s*)+/, "").replace(/^Ma\.\s*/, "María ").replace(/\s*\(IP\)$/, ""));
        continue;
      }
      if (wt === "text-editor.default" && cat !== "actual") {
        const nombres = w.querySelectorAll("p, li").map((p) => limpiar(p.text));
        const lista = nombres.length ? nombres : w.innerHTML.split(/<br\s*\/?>/i).map((x) => limpiar(parse(x).text));
        grupos[cat].push(...lista.flatMap((x) => x.split(/\n/)).map(limpiar).filter((x) => x && x.length < 60));
      }
    }
    const personas = await ctx.client.fetch<PersonaSanity[]>(`*[_type == "persona" && !(_id in path("drafts.**"))]`);
    // Coincidencia por nombre y primer apellido (el INDI usa nombres completos: "Karen Moreira Tricot")
    const base = (n: string) => clavePersona(n).replace(/[^a-z ]/g, "").split(" ").filter(Boolean);
    const buscar = (n: string) => {
      const [nom, ap] = base(n);
      return personas.find((p) => {
        const [pn, pa] = base(p.nombre);
        return clavePersona(p.nombre) === clavePersona(n) || (pn === nom && pa === ap);
      });
    };
    const notas: string[] = [];
    let creadas = 0;
    let sumadas = 0;
    for (const categoria of ["alumni", "externo", "estudiante"] as const) {
      for (const nombre of grupos[categoria]) {
        const previa = buscar(nombre);
        if (previa?.participaciones?.some((x) => x.grupo === GRUPO)) {
          const actual = previa.participaciones.find((x) => x.grupo === GRUPO)!;
          if (actual.categoria !== categoria) notas.push(`${previa.nombre}: en el INDI figura como ${categoria}; en Sanity es ${actual.categoria} (no se cambió).`);
          continue;
        }
        const participacion = { _key: k(), _type: "participacion", grupo: GRUPO, categoria };
        if (previa) {
          agregar(ctx, { ...previa, participaciones: [...(previa.participaciones ?? []), participacion] });
          sumadas++;
        } else {
          agregar(ctx, { _id: id("persona", nombre), _type: "persona", nombre, slug: slug(slugify(nombre)), participaciones: [participacion], notaInterna: "[indi] Importada del equipo del sitio del INDI." });
          creadas++;
        }
      }
    }
    for (const nombre of grupos.actual) {
      const previa = buscar(nombre);
      const enLinea = previa?.participaciones?.find((x) => x.grupo === GRUPO);
      if (!enLinea || !["coordinacion", "investigacion"].includes(enLinea.categoria)) {
        notas.push(`${nombre}: el INDI lo/la lista en el equipo actual; en Sanity ${enLinea ? `es ${enLinea.categoria}` : "no está en la línea"} (no se cambió).`);
      }
    }
    console.log(`  equipo: ${creadas} personas nuevas, ${sumadas} sumadas a la línea`);
    notas.forEach((n) => console.log(`    · ${n}`));
  }

  /* Instituciones colaboradoras */
  {
    const raiz = await leer("/colaboradores/");
    const widgets = raiz.querySelector('[data-elementor-type="wp-page"]')!.querySelectorAll(".elementor-widget");
    let logo: { src?: string; url?: string } = {};
    let orden = 0;
    for (const w of widgets) {
      const wt = w.getAttribute("data-widget_type");
      if (wt === "image.default") logo = { src: w.querySelector("img")?.getAttribute("src"), url: w.querySelector("a")?.getAttribute("href") };
      else if (wt === "heading.default") {
        const nombre = limpiar(w.text);
        if (nombre === "Colaboradores") continue;
        const a = logo.src ? await subirUrl(ctx, logo.src, "image") : null;
        agregar(ctx, {
          _id: id("institucion-indi", nombre),
          _type: "institucion",
          nombre,
          grupo: GRUPO,
          logo: a ? { _type: "image", asset: { _type: "reference", _ref: a._id } } : undefined,
          url: logo.url ?? w.querySelector("a")?.getAttribute("href"),
          orden: orden++,
        });
        logo = {};
      }
    }
    console.log(`  instituciones: ${orden}`);
  }

  /* Portada: los campos "Sitio propio" de la línea */
  {
    const linea = await ctx.client.fetch<Doc | null>(`*[_type == "linea" && grupo == $g && !(_id in path("drafts.**"))][0]`, { g: GRUPO });
    if (!linea) throw new Error("No está la línea Evaluación del desarrollo en Sanity: correr antes el módulo cicea");
    const raiz = await leer("/");
    const botones = raiz.querySelectorAll('[data-elementor-type="wp-page"] [data-widget_type="button.default"] a').map((a) => ({ texto: limpiar(a.text), href: a.getAttribute("href") }));
    const boton = async (texto: string) => {
      const b = botones.find((x) => x.texto === texto);
      return destino(ctx, b?.href, rutasPaginas, rutasEntradas);
    };
    const intro = limpiar(raiz.querySelector('[data-elementor-type="wp-page"] [data-widget_type="text-editor.default"]')?.text ?? "");
    const llamado = (titulo: string, texto: string, boton: { texto: string; url?: string }) =>
      boton.url ? { _key: k(), _type: "llamado", titulo: L({ es: titulo }), texto: LL({ es: texto }), boton: { _type: "enlace", texto: boton.texto, url: boton.url } } : undefined;
    agregar(ctx, {
      ...linea,
      sitioNombre: "INDI",
      sitioTitulo: L({ es: "Inventario de Desarrollo Infantil", en: "Child Development Inventory" }),
      sitioBajada: LL({ es: `Fortaleciendo el derecho a la atención oportuna. ${intro}` }),
      sitioEmail: "indi@pedeciba.edu.uy",
      sitioDestacados: [
        llamado("Descargá nuestro libro", "El Inventario de Desarrollo Infantil y la evaluación sistemática del desarrollo en contextos educativos. Teoría, creación e implementación.", { texto: "Descargar", url: await boton("Descargar") }),
        llamado("Participá", "Si estás interesado en formar parte de nuestro proyecto, completá el siguiente formulario.", { texto: "Formulario", url: await boton("Formulario") }),
        llamado("Contactanos", "Si tenés dudas sobre el uso del INDI aplicado a una institución, ponete en contacto con nosotros.", { texto: "Contacto", url: `${BASE}/equipo/#contacto` }),
      ].filter(Boolean),
      // El sitio de la línea ahora es parte del de CICEA: sin enlace al sitio viejo
      sitioWeb: undefined,
    });
  }

  /* Proyectos de la línea cargados antes (INDI, INCA-EI): sus enlaces al sitio del INDI pasan a las páginas nuevas */
  {
    const previos = await ctx.client.fetch<(Doc & { enlaces?: { _key: string; texto: string; url: string }[] })[]>(
      `*[_type == "proyecto" && grupo == $g && !string::startsWith(_id, "proyecto-indi-") && !(_id in path("drafts.**"))]`,
      { g: GRUPO },
    );
    for (const p of previos) {
      if (!p.enlaces?.some((e) => e.url.includes("indi.ei.udelar.edu.uy"))) continue;
      const enlaces = [];
      for (const e of p.enlaces) {
        const url = e.url.includes("indi.ei.udelar.edu.uy") ? await destino(ctx, e.url, rutasPaginas, rutasEntradas) : e.url;
        enlaces.push({ ...e, url: url === `${BASE}/` ? `${BASE}/sobre-indi/` : url });
      }
      agregar(ctx, { ...p, enlaces });
    }
  }

  if (fallas.length) console.warn(`  ! no se pudieron bajar ${fallas.length} archivos:`, fallas);
  console.log(`  archivos subidos: ${[...subidos.values()].filter(Boolean).length}`);
}

const sinMarcas = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
