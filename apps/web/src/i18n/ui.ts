export type Lang = "es" | "en";
export const langs: Lang[] = ["es", "en"];

/**
 * Secciones de Cognición Numérica y su ruta en cada idioma, bajo la ruta del grupo dentro del sitio de CICEA
 * (/cognicion-numerica/… y /en/numerical-cognition/…). La clave es estable; la ruta es la URL pública.
 */
/** Ruta base del sitio ("" en local; "/cicea-web" en GitHub Pages). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
/** Antepone la ruta base a una ruta absoluta del sitio ("/x/" → "/cicea-web/x/"). */
export const withBase = (path: string) => `${BASE}${path}`;
const CN = { es: withBase("/cognicion-numerica"), en: withBase("/en/numerical-cognition") } as const;
export const routes = {
  inicio: { es: `${CN.es}/`, en: `${CN.en}/` },
  // Investigación y Publicaciones van juntas en "Proyectos" (dos pestañas: #investigacion y #publicaciones)
  proyectos: { es: `${CN.es}/proyectos/`, en: `${CN.en}/projects/` },
  recursos: { es: `${CN.es}/recursos/`, en: `${CN.en}/resources/` },
  equipo: { es: `${CN.es}/equipo/`, en: `${CN.en}/team/` },
  difusion: { es: `${CN.es}/difusion/`, en: `${CN.en}/outreach/` },
  contacto: { es: `${CN.es}/contacto/`, en: `${CN.en}/contact/` },
} as const;
export type RouteKey = keyof typeof routes;
/** Página de una herramienta (PUMA, Matemáticas Monstruosas, Cajas Mágicas), dentro de Recursos */
export const rutaFicha = (slug: string) => ({ es: `${routes.recursos.es}${slug}/`, en: `${routes.recursos.en}${slug}/` });

export const nav: RouteKey[] = ["proyectos", "recursos", "equipo", "difusion", "contacto"];

/**
 * Secciones del CENTRO (CICEA en general), en la raíz del sitio. Mismo patrón que las de Cognición Numérica:
 * la clave es estable, la ruta es la URL pública en cada idioma.
 */
export const ciceaRoutes = {
  inicio: { es: withBase("/"), en: withBase("/en/") },
  nosotros: { es: withBase("/nosotros/"), en: withBase("/en/about/") },
  investigacion: { es: withBase("/investigacion/"), en: withBase("/en/research/") },
  proyectos: { es: withBase("/proyectos/"), en: withBase("/en/projects/") },
  docencia: { es: withBase("/docencia/"), en: withBase("/en/teaching/") },
  novedades: { es: withBase("/novedades/"), en: withBase("/en/news/") },
  publicaciones: { es: withBase("/publicaciones/"), en: withBase("/en/publications/") },
  contacto: { es: withBase("/contacto/"), en: withBase("/en/contact/") },
} as const;
export type CiceaRouteKey = keyof typeof ciceaRoutes;

export const ciceaNav: CiceaRouteKey[] = ["nosotros", "investigacion", "proyectos", "docencia", "novedades", "publicaciones", "contacto"];

export const ciceaTitles: Record<CiceaRouteKey, Record<Lang, string>> = {
  inicio: { es: "Inicio", en: "Home" },
  nosotros: { es: "Nosotros", en: "About us" },
  investigacion: { es: "Investigación", en: "Research" },
  proyectos: { es: "Proyectos", en: "Projects" },
  docencia: { es: "Docencia", en: "Teaching" },
  novedades: { es: "Novedades", en: "News" },
  publicaciones: { es: "Publicaciones", en: "Publications" },
  contacto: { es: "Contacto", en: "Contact" },
};

/**
 * Secciones de EVALUACIÓN DEL DESARROLLO (el sitio del INDI), bajo la ruta de la línea. Mismo patrón:
 * la clave es estable, la ruta es la URL pública en cada idioma.
 */
const ED = { es: withBase("/evaluacion-desarrollo"), en: withBase("/en/developmental-assessment") } as const;
export const edRoutes = {
  inicio: { es: `${ED.es}/`, en: `${ED.en}/` },
  sobre: { es: `${ED.es}/sobre-indi/`, en: `${ED.en}/about-indi/` },
  /** Proyectos y publicaciones, en pestañas (como Cognición Numérica) */
  investigacion: { es: `${ED.es}/investigacion/`, en: `${ED.en}/research/` },
  /** Para docentes y para familias, en pestañas */
  recursos: { es: `${ED.es}/recursos/`, en: `${ED.en}/resources/` },
  /** Noticias y Blog docente, en pestañas */
  novedades: { es: `${ED.es}/novedades/`, en: `${ED.en}/news/` },
  /** El equipo, las instituciones y el contacto */
  equipo: { es: `${ED.es}/equipo/`, en: `${ED.en}/team/` },
  /** Páginas sueltas, fuera del menú (p. ej. términos de la app FODI) */
  paginas: { es: `${ED.es}/paginas/`, en: `${ED.en}/pages/` },
} as const;
export type EdRouteKey = keyof typeof edRoutes;

export const edNav: EdRouteKey[] = ["sobre", "investigacion", "recursos", "novedades", "equipo"];

export const edTitles: Record<EdRouteKey, Record<Lang, string>> = {
  inicio: { es: "Inicio", en: "Home" },
  sobre: { es: "Sobre INDI", en: "About INDI" },
  investigacion: { es: "Investigación", en: "Research" },
  recursos: { es: "Recursos", en: "Resources" },
  novedades: { es: "Novedades", en: "News" },
  equipo: { es: "Equipo", en: "Team" },
  paginas: { es: "Páginas", en: "Pages" },
};

/**
 * Secciones de las líneas con el sitio común (views/Linea.astro): DESARROLLO DEL LENGUAJE y TECNOLOGÍA Y EDUCACIÓN.
 * Mismo armado que Evaluación del desarrollo. La barra muestra solo las que tienen contenido en Sanity
 * (ver ~/lib/lineas-rutas).
 */
const rutasLinea = (baseEs: string, baseEn: string) => {
  const ruta = (es: string, en: string) => ({ es: withBase(`${baseEs}/${es}`), en: withBase(`${baseEn}/${en}`) });
  return {
    inicio: ruta("", ""),
    /** Páginas de la sección "Sobre" cargadas en Sanity */
    sobre: ruta("la-linea/", "the-line/"),
    /** Proyectos y publicaciones, en pestañas */
    investigacion: ruta("investigacion/", "research/"),
    recursos: ruta("recursos/", "resources/"),
    novedades: ruta("novedades/", "news/"),
    equipo: ruta("equipo/", "team/"),
    paginas: ruta("paginas/", "pages/"),
  };
};
export const lineaRoutes = {
  "desarrollo-lenguaje": rutasLinea("/desarrollo-lenguaje", "/en/language-development"),
  "tecnologia-educacion": rutasLinea("/tecnologia-educacion", "/en/technology-education"),
};
/** Líneas que usan el sitio común */
export type LineaConSitio = keyof typeof lineaRoutes;
export const esLineaConSitio = (g: string): g is LineaConSitio => g in lineaRoutes;
export type LineaRouteKey = keyof ReturnType<typeof rutasLinea>;

export const lineaTitles: Record<LineaRouteKey, Record<Lang, string>> = {
  inicio: { es: "Inicio", en: "Home" },
  sobre: { es: "La línea", en: "The line" },
  investigacion: { es: "Investigación", en: "Research" },
  recursos: { es: "Recursos", en: "Resources" },
  novedades: { es: "Novedades", en: "News" },
  equipo: { es: "Equipo", en: "Team" },
  paginas: { es: "Páginas", en: "Pages" },
};

/**
 * Direcciones viejas de la línea (de antes de agrupar las secciones) que pueden estar guardadas en Sanity:
 * se pasan a la sección o pestaña nueva. Se prueban en orden; la primera que coincide gana.
 */
const ED_VIEJAS = "/evaluacion-desarrollo/";
/** [ruta vieja, sección nueva si era la portada de la sección, prefijo nuevo de sus páginas] */
const ALIAS_ED: [string, string, string?][] = [
  ["proyectos/", "investigacion/#proyectos", "investigacion/"],
  ["publicaciones/", "investigacion/#publicaciones"],
  ["familias/", "recursos/#familias", "recursos/"],
  ["contacto/", "equipo/#contacto"],
];

/** Ruta del sitio de una dirección interna guardada en Sanity ("/evaluacion-desarrollo/…"), con la base y en el idioma */
export function rutaInterna(href: string, lang: Lang) {
  if (!href.startsWith("/")) return href;
  {
    const [ruta, hash] = href.split("#");
    for (const [vieja, portada, paginas] of ALIAS_ED) {
      const desde = ED_VIEJAS + vieja;
      if (ruta === desde) href = hash ? ED_VIEJAS + portada.split("#")[0] + `#${hash}` : ED_VIEJAS + portada;
      else if (paginas && ruta.startsWith(desde)) href = ED_VIEJAS + paginas + ruta.slice(desde.length) + (hash ? `#${hash}` : "");
      else continue;
      break;
    }
  }
  const grupo = href.split("/")[1];
  const tabla = grupo === "evaluacion-desarrollo" ? edRoutes : grupo === "cognicion-numerica" ? routes : esLineaConSitio(grupo) ? lineaRoutes[grupo] : undefined;
  if (lang === "en" && tabla) {
    const [ruta, hash = ""] = href.split("#");
    for (const k of Object.keys(tabla) as (keyof typeof tabla)[]) {
      const es = tabla[k].es.replace(BASE, "");
      if (ruta.startsWith(es) && (ruta === es || k !== "inicio")) {
        return tabla[k].en + ruta.slice(es.length) + (hash ? `#${hash}` : "");
      }
    }
  }
  return withBase(href);
}

export const ui = {
  es: {
    "site.name": "Cognición Numérica",
    "site.description":
      "Grupo de investigación de CICEA (Udelar) que estudia cómo niñas y niños desarrollan el sentido numérico y cómo favorecer el aprendizaje de la matemática en el aula.",
    "skip": "Saltar al contenido",
    "nav.label": "Secciones de Cognición Numérica",
    "nav.menu": "Menú",
    "lang.switch": "English",
    "lang.switchLabel": "Ver esta página en inglés",
    "notTranslated": "Este contenido todavía no está traducido.",
    "footer.contact": "Contacto",
    "footer.group": "Un grupo de",
    "footer.udelar": "Universidad de la República, Uruguay",
    "page.proyectos": "Investigación",
    "page.investigacion": "Proyectos",
    "page.publicaciones": "Publicaciones",
    "page.recursos": "Recursos",
    "page.equipo": "Equipo",
    "page.difusion": "Difusión",
    "page.contacto": "Contacto",
    "page.inicio": "Inicio",
  },
  en: {
    "site.name": "Numerical Cognition",
    "site.description":
      "A CICEA (Udelar) research group studying how children develop number sense and how to support mathematics learning in the classroom.",
    "skip": "Skip to content",
    "nav.label": "Numerical Cognition sections",
    "nav.menu": "Menu",
    "lang.switch": "Español",
    "lang.switchLabel": "View this page in Spanish",
    "notTranslated": "This content has not been translated yet. Showing the Spanish original.",
    "footer.contact": "Contact",
    "footer.group": "A research group of",
    "footer.udelar": "Universidad de la República, Uruguay",
    "page.proyectos": "Research",
    "page.investigacion": "Projects",
    "page.publicaciones": "Publications",
    "page.recursos": "Resources",
    "page.equipo": "Team",
    "page.difusion": "Outreach",
    "page.contacto": "Contact",
    "page.inicio": "Home",
  },
} as const;

export type UiKey = keyof (typeof ui)["es"];

export function useT(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui.es[key];
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}

export function pageTitle(key: RouteKey, lang: Lang) {
  return ui[lang][`page.${key}` as UiKey];
}
