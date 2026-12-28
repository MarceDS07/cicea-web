/**
 * Documentos del sitio de CICEA. Los campos siguen el contenido provisorio de `apps/web/src/content/`,
 * del que se migra todo con `npm run migrar -w @cicea/studio`.
 */
import { defineArrayMember, defineField, defineType, type SanityDocument } from "sanity";
import { campoGrupo, campoGrupos, campoOrden, opcionesGrupo } from "./comunes";

const slug = (from = "titulo.es") =>
  defineField({ name: "slug", title: "Dirección (slug)", type: "slug", options: { source: from, maxLength: 96 }, validation: (r) => r.required() });

/** Para los textos con datos en duda: el sitio saca lo que está entre esos signos (ver apps/web/src/lib/sanity.ts) */
const POR_CONFIRMAR = "Lo que va entre ⟦ y ⟧ es un dato por confirmar y no sale en la web. Para publicarlo, borrá los dos signos.";

/* ───────────── Configuración general (documento único) ───────────── */

export const configuracion = defineType({
  name: "configuracion",
  title: "Configuración de CICEA",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "nosotros", title: "Nosotros" },
    { name: "contacto", title: "Contacto y redes" },
    { name: "maestria", title: "Maestría" },
  ],
  fields: [
    defineField({ name: "nombre", title: "Nombre del centro", type: "texto", group: "general" }),
    defineField({ name: "bienvenida", title: "Bienvenida (portada)", type: "textoLargo", group: "general" }),
    defineField({ name: "lineasIntro", title: "Introducción a las líneas (portada)", type: "textoLargo", group: "general" }),
    defineField({
      name: "herramientasPortada",
      title: "Herramientas para el aula (portada)",
      description: "Las tarjetas de color de la portada. Se ordenan arrastrándolas.",
      type: "array",
      group: "general",
      of: [
        defineArrayMember({
          type: "object",
          name: "herramientaPortada",
          fields: [
            defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required() }),
            campoGrupo({ title: "Línea (da el color)", requerido: true }),
            defineField({ name: "texto", title: "Qué es", type: "texto" }),
            defineField({ name: "edad", title: "Para qué edades", type: "texto" }),
            defineField({
              name: "url",
              title: "Adónde lleva",
              description: "Dirección en español dentro del sitio. Ej.: /evaluacion-desarrollo/sobre-indi/",
              type: "url",
              validation: (r) => r.required().uri({ scheme: ["http", "https"], allowRelative: true }),
            }),
          ],
          preview: { select: { title: "nombre", subtitle: "texto.es" } },
        }),
      ],
    }),
    defineField({
      name: "presentacion",
      title: "Presentación (abre la página Nosotros)",
      description: "El primer párrafo va más grande.",
      type: "array",
      of: [{ type: "textoLargo" }],
      group: "nosotros",
    }),
    defineField({ name: "objetivo", title: "Objetivo", description: "Sale en la portada.", type: "textoLargo", group: "nosotros" }),
    defineField({ name: "cienciasCognitivas", title: "Qué son las Ciencias Cognitivas", type: "textoLargo", group: "nosotros" }),
    defineField({
      name: "ejes",
      title: "Docencia, investigación y extensión",
      type: "array",
      group: "nosotros",
      of: [
        defineArrayMember({
          type: "object",
          name: "eje",
          fields: [
            defineField({ name: "titulo", title: "Título", type: "texto" }),
            defineField({ name: "texto", title: "Texto", type: "textoLargo" }),
          ],
          preview: { select: { title: "titulo.es" } },
        }),
      ],
    }),
    defineField({
      name: "laboratorio",
      title: "Laboratorio de Lengua de Señas Uruguaya",
      type: "object",
      group: "nosotros",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: "titulo", title: "Título", type: "texto" }),
        defineField({ name: "parrafos", title: "Texto", type: "array", of: [{ type: "textoLargo" }] }),
        defineField({ name: "enlace", title: "Enlace", type: "enlaceBilingue" }),
      ],
    }),
    defineField({ name: "direccion", title: "Dirección", type: "string", group: "contacto" }),
    defineField({ name: "telefono", title: "Teléfono", type: "string", group: "contacto" }),
    defineField({ name: "email", title: "Correo", type: "string", group: "contacto" }),
    defineField({ name: "redes", title: "Redes sociales", type: "array", of: [{ type: "enlace" }], group: "contacto" }),
    defineField({
      name: "enlacesDeInteres",
      title: "Enlaces de interés",
      type: "array",
      group: "contacto",
      of: [
        defineArrayMember({
          type: "object",
          name: "enlaceConLogo",
          fields: [
            defineField({ name: "texto", title: "Nombre", type: "string" }),
            defineField({ name: "url", title: "Dirección", type: "url" }),
            defineField({ name: "logo", title: "Logo", type: "image" }),
          ],
          preview: { select: { title: "texto", subtitle: "url", media: "logo" } },
        }),
      ],
    }),
    defineField({ name: "maestriaNombre", title: "Nombre", type: "texto", group: "maestria" }),
    defineField({ name: "maestriaDescripcion", title: "Descripción", type: "array", of: [{ type: "textoLargo" }], group: "maestria" }),
    defineField({ name: "maestriaSitio", title: "Sitio web", type: "url", group: "maestria" }),
    defineField({ name: "maestriaEmail", title: "Correo", type: "string", group: "maestria" }),
    defineField({ name: "maestriaLogo", title: "Logo", type: "image", group: "maestria" }),
  ],
  preview: { prepare: () => ({ title: "Configuración de CICEA" }) },
});

/* ───────────── Líneas de investigación (una por grupo) ───────────── */

export const linea = defineType({
  name: "linea",
  title: "Línea de investigación",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "sitio", title: "Sitio propio" },
  ],
  fields: [
    { ...campoGrupo({ requerido: true }), group: "general" },
    defineField({
      name: "resumen",
      title: "Presentación breve",
      description: "Abre la página de la línea y sale en la portada del centro.",
      type: "textoLargo",
      group: "general",
    }),
    defineField({ name: "investigacion", title: "Texto de la página Investigación", type: "textoLargo", group: "general" }),
    defineField({ name: "descripcion", title: "La línea (texto ampliado)", description: "Sigue a la presentación breve en la página de la línea: conviene que no la repita.", type: "array", of: [{ type: "textoLargo" }], group: "general" }),
    defineField({ name: "proyectosEnCurso", title: "Proyectos en curso (texto)", type: "textoLargo", group: "general" }),
    defineField({ name: "imagen", title: "Imagen", type: "imagenConTexto", group: "general" }),
    defineField({ name: "sitioWeb", title: "Sitio web propio", type: "url", group: "general" }),
    // Sitio de la línea dentro de este sitio
    defineField({ name: "sitioNombre", title: "Nombre del sitio de la línea", description: "Ej.: INDI", type: "string", group: "sitio" }),
    defineField({ name: "sitioTitulo", title: "Título de la portada", description: "Vacío = el nombre de la línea.", type: "texto", group: "sitio" }),
    defineField({ name: "sitioBajada", title: "Bajada de la portada", description: "Vacía = la presentación breve.", type: "textoLargo", group: "sitio" }),
    defineField({
      name: "familiasDossier",
      title: "Dossier para familias (PDF)",
      description: "Sale en la portada de la línea y en Recursos → Para familias.",
      type: "file",
      options: { accept: "application/pdf" },
      group: "sitio",
      hidden: ({ document }) => document?.grupo !== "evaluacion-desarrollo",
    }),
    defineField({
      name: "familiasVideo",
      title: "Video para familias",
      description: "Enlace de YouTube.",
      type: "url",
      group: "sitio",
      hidden: ({ document }) => document?.grupo !== "evaluacion-desarrollo",
    }),
    defineField({ name: "sitioEmail", title: "Correo de contacto", type: "string", group: "sitio" }),
    defineField({
      name: "sitioDestacados",
      title: "Llamados de la portada",
      description: "Ej.: Descargá nuestro libro, Participá, Contactanos.",
      type: "array",
      group: "sitio",
      of: [
        defineArrayMember({
          type: "object",
          name: "llamado",
          fields: [
            defineField({ name: "titulo", title: "Título", type: "texto" }),
            defineField({ name: "texto", title: "Texto", type: "textoLargo" }),
            defineField({ name: "boton", title: "Botón", type: "enlace" }),
          ],
          preview: { select: { title: "titulo.es", subtitle: "boton.url" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { grupo: "grupo", media: "imagen" },
    prepare: ({ grupo, media }) => ({ title: opcionesGrupo.find((o) => o.value === grupo)?.title ?? grupo, media }),
  },
});

/* ───────────── Personas ───────────── */

export const categoriasEquipo = [
  { title: "Coordinación / dirección", value: "coordinacion" },
  { title: "Equipo de investigación", value: "investigacion" },
  { title: "Colaborador/a externo/a", value: "externo" },
  { title: "Estudiante", value: "estudiante" },
  { title: "Alumni", value: "alumni" },
];

export const persona = defineType({
  name: "persona",
  title: "Persona",
  type: "document",
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required() }),
    slug("nombre"),
    defineField({ name: "foto", title: "Foto", type: "image", options: { hotspot: true } }),
    defineField({ name: "formacion", title: "Formación", description: "Título corto, debajo del nombre. Ej.: Doctora en Psicología", type: "string" }),
    defineField({
      name: "cargo",
      title: "Cargo en CICEA",
      description: "Ej.: Co-Director del Centro e investigador principal de la línea Evaluación del desarrollo.",
      type: "texto",
    }),
    defineField({
      name: "descripcion",
      title: "Descripción",
      description: "Se lee al dar vuelta la tarjeta de la persona.",
      type: "textoLargo",
    }),
    defineField({ name: "cvuy", title: "Enlace al CVUy", description: "Al hacer clic en la tarjeta se abre este enlace.", type: "url" }),
    defineField({
      name: "destacada",
      title: "Mostrar en la portada del centro",
      description: "Para la dirección y las y los investigadores principales. El resto aparece en la página de su línea.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "ordenPortada",
      title: "Orden en la portada",
      description: "Menor = aparece antes. Sin número, va después de los que tienen, con la dirección primero y el resto en el orden de las líneas.",
      type: "number",
      hidden: ({ document }) => !document?.destacada,
    }),
    defineField({
      name: "participaciones",
      title: "Grupos en los que participa",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "participacion",
          fields: [
            campoGrupo({ requerido: true }),
            defineField({ name: "categoria", title: "Rol", type: "string", options: { list: categoriasEquipo }, initialValue: "investigacion" }),
            defineField({ name: "orden", title: "Orden en el equipo", description: "Menor = aparece antes dentro de su rol.", type: "number" }),
          ],
          preview: {
            select: { grupo: "grupo", categoria: "categoria" },
            prepare: ({ grupo, categoria }) => ({
              title: opcionesGrupo.find((o) => o.value === grupo)?.title ?? grupo,
              subtitle: categoriasEquipo.find((c) => c.value === categoria)?.title,
            }),
          },
        }),
      ],
    }),
    defineField({ name: "distinciones", title: "Premios y distinciones", type: "array", of: [{ type: "texto" }] }),
    defineField({ name: "orden", title: "Orden", description: "Menor = aparece antes dentro de su rol.", type: "number" }),
    defineField({ name: "notaInterna", title: "Nota interna", description: "No se publica. Para dudas pendientes.", type: "text", rows: 2 }),
  ],
  orderings: [{ title: "Orden", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: { select: { title: "nombre", subtitle: "formacion", media: "foto" } },
});

/* ───────────── Proyectos ───────────── */

export const proyecto = defineType({
  name: "proyecto",
  title: "Proyecto",
  type: "document",
  groups: [
    { name: "principal", title: "Principal", default: true },
    { name: "detalle", title: "Detalle" },
  ],
  fields: [
    defineField({ name: "titulo", title: "Título", type: "texto", group: "principal" }),
    slug(),
    campoGrupo({ requerido: true }),
    defineField({ name: "sigla", title: "Nombre corto o marca", description: "Ej.: Lexiland, PUMa", type: "string", group: "principal" }),
    defineField({ name: "inicio", title: "Año de inicio", type: "number", group: "principal" }),
    { ...campoOrden(), group: "principal" },
    defineField({ name: "resumen", title: "Resumen", type: "textoLargo", group: "principal" }),
    defineField({ name: "descripcion", title: "Descripción ampliada", type: "array", of: [{ type: "textoLargo" }], group: "principal" }),
    defineField({ name: "enlaces", title: "Enlaces", type: "array", of: [{ type: "enlace" }], group: "principal" }),
    defineField({ name: "logo", title: "Logo", type: "image", group: "principal" }),
    defineField({ name: "imagen", title: "Imagen", type: "imagenConTexto", group: "principal" }),
    defineField({ name: "financiador", title: "Financiador", type: "string", group: "detalle" }),
    defineField({ name: "periodo", title: "Período", description: "Ej.: Febrero 2025 – Febrero 2026", type: "texto", group: "detalle" }),
    defineField({ name: "responsables", title: "Responsables", type: "array", of: [{ type: "string" }], group: "detalle" }),
    defineField({ name: "equipo", title: "Equipo", type: "array", of: [{ type: "string" }], group: "detalle" }),
    defineField({ name: "marco", title: "Proyecto marco", type: "texto", group: "detalle" }),
    defineField({ name: "estado", title: "Etapa actual", type: "texto", group: "detalle" }),
    defineField({ name: "pregunta", title: "Pregunta de investigación", type: "textoLargo", group: "detalle" }),
    defineField({ name: "poblacion", title: "Población", type: "texto", group: "detalle" }),
    defineField({ name: "etapas", title: "Etapas", type: "array", of: [{ type: "textoLargo" }], group: "detalle" }),
  ],
  orderings: [{ title: "Más recientes", name: "inicioDesc", by: [{ field: "inicio", direction: "desc" }] }],
  preview: { select: { title: "titulo.es", subtitle: "inicio", media: "logo" } },
});

/* ───────────── Publicaciones ───────────── */

export const tiposPublicacion = [
  { title: "Artículo", value: "articulo" },
  { title: "Capítulo de libro", value: "capitulo" },
  { title: "Ponencia", value: "ponencia" },
  { title: "Libro", value: "libro" },
  { title: "Divulgación", value: "divulgacion" },
  { title: "Informe", value: "informe" },
  { title: "Tesis", value: "tesis" },
  { title: "Registro o patente", value: "registro" },
];

export const publicacion = defineType({
  name: "publicacion",
  title: "Publicación",
  type: "document",
  fields: [
    defineField({ name: "tipo", title: "Tipo", type: "string", options: { list: tiposPublicacion }, validation: (r) => r.required() }),
    defineField({ name: "anio", title: "Año", type: "number", validation: (r) => r.required().integer() }),
    campoGrupos(),
    defineField({
      name: "cita",
      title: "Cita completa",
      description: "Para publicaciones cargadas como una sola cita. Si se completan autores y título, se usan esos campos.",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "autores", title: "Autores", type: "string" }),
    defineField({ name: "titulo", title: "Título", type: "string" }),
    defineField({ name: "medio", title: "Revista, libro o medio", type: "string" }),
    defineField({ name: "doi", title: "DOI", description: "Sin https://doi.org/", type: "string" }),
    defineField({ name: "enlace", title: "Enlace", description: "Cuando no hay DOI", type: "url" }),
    defineField({ name: "enPrensa", title: "En prensa", type: "boolean", initialValue: false }),
    campoOrden(),
  ],
  orderings: [{ title: "Más recientes", name: "anioDesc", by: [{ field: "anio", direction: "desc" }] }],
  preview: {
    select: { titulo: "titulo", cita: "cita", anio: "anio", tipo: "tipo" },
    prepare: ({ titulo, cita, anio, tipo }) => ({
      title: titulo || cita,
      subtitle: [anio, tiposPublicacion.find((t) => t.value === tipo)?.title].filter(Boolean).join(" · "),
    }),
  },
});

/* ───────────── Entradas: blog, actividades y cursos ───────────── */

export const tiposEntrada = [
  { title: "Noticia", value: "noticia" },
  { title: "Artículo del blog", value: "blog" },
  { title: "Actividad", value: "actividad" },
  { title: "Curso / formación", value: "formacion" },
];

export const entrada = defineType({
  name: "entrada",
  title: "Entrada",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required() }),
    slug("titulo"),
    defineField({ name: "tipo", title: "Tipo", type: "string", options: { list: tiposEntrada, layout: "radio" }, initialValue: "blog", validation: (r) => r.required() }),
    defineField({ name: "fecha", title: "Fecha", type: "date", validation: (r) => r.required() }),
    campoGrupos(),
    defineField({ name: "portada", title: "Portada", type: "imagenConTexto" }),
    defineField({ name: "tituloEn", title: "Título en inglés", type: "string" }),
    defineField({ name: "resumen", title: "Resumen", description: "Una o dos oraciones para los listados.", type: "text", rows: 3 }),
    defineField({ name: "resumenEn", title: "Resumen en inglés", type: "text", rows: 3 }),
    defineField({ name: "cuerpo", title: "Cuerpo", type: "cuerpo" }),
    defineField({
      name: "curso",
      title: "Datos del curso",
      type: "object",
      hidden: ({ parent }) => parent?.tipo !== "formacion",
      fields: [
        defineField({ name: "inicio", title: "Inicio", type: "string" }),
        defineField({ name: "finalizado", title: "Finalizado", type: "boolean" }),
        defineField({ name: "destinatarios", title: "Destinatarios", type: "string" }),
        defineField({ name: "modalidad", title: "Modalidad", type: "string" }),
      ],
    }),
    defineField({ name: "fuente", title: "Dirección en el sitio anterior", type: "url", readOnly: true }),
  ],
  orderings: [{ title: "Más recientes", name: "fechaDesc", by: [{ field: "fecha", direction: "desc" }] }],
  preview: {
    select: { title: "titulo", fecha: "fecha", tipo: "tipo", media: "portada" },
    prepare: ({ title, fecha, tipo, media }) => ({
      title,
      subtitle: [fecha, tiposEntrada.find((t) => t.value === tipo)?.title].filter(Boolean).join(" · "),
      media,
    }),
  },
});

/* ───────────── Difusión (prensa, charlas, videos, distinciones) ───────────── */

export const difusion = defineType({
  name: "difusion",
  title: "Difusión",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "medio", title: "Medio o lugar", type: "string" }),
    defineField({ name: "fecha", title: "Fecha", description: "AAAA, AAAA-MM o AAAA-MM-DD", type: "string", validation: (r) => r.required().regex(/^\d{4}(-\d{2}){0,2}$/) }),
    defineField({ name: "tipo", title: "Tipo", type: "string", options: { list: ["prensa", "charla", "video", "distincion"] } }),
    defineField({ name: "enlace", title: "Enlace", type: "url" }),
    defineField({ name: "personas", title: "Personas", type: "string" }),
    campoGrupos(),
    campoOrden(),
  ],
  preview: { select: { title: "titulo", subtitle: "fecha" } },
});

/* ───────────── Recursos e instituciones (Cognición Numérica) ───────────── */

export const recurso = defineType({
  name: "recurso",
  title: "Recurso",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "texto" }),
    campoGrupo(),
    defineField({ name: "tipo", title: "Tipo", type: "string", options: { list: ["app", "libro", "plataforma"] } }),
    defineField({ name: "publico", title: "Público", type: "array", of: [{ type: "string" }], options: { list: ["docentes", "familias", "investigadores"] } }),
    defineField({ name: "descripcion", title: "Descripción", type: "textoLargo" }),
    defineField({ name: "enlace", title: "Enlace", type: "url" }),
    campoOrden(),
  ],
  preview: { select: { title: "titulo.es", subtitle: "tipo" } },
});

export const institucion = defineType({
  name: "institucion",
  title: "Institución",
  type: "document",
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required() }),
    campoGrupo(),
    defineField({ name: "rol", title: "Relación con el grupo", type: "textoLargo" }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({ name: "url", title: "Sitio web", type: "url" }),
    campoOrden(),
  ],
  preview: { select: { title: "nombre", subtitle: "rol.es", media: "logo" } },
});

/* ───────────── Páginas de contenido (sitio de una línea) ───────────── */

export const seccionesPagina = [
  { title: "Sobre el instrumento", value: "sobre" },
  { title: "Dimensión evaluada", value: "dimension" },
  { title: "Proyectos", value: "proyectos" },
  { title: "Recursos", value: "recursos" },
  { title: "Familias", value: "familias" },
  { title: "Otra (sin menú)", value: "otra" },
];

export const pagina = defineType({
  name: "pagina",
  title: "Página",
  type: "document",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "texto", validation: (r) => r.required() }),
    slug(),
    campoGrupo({ requerido: true }),
    defineField({
      name: "seccion",
      title: "Sección",
      description: "Dónde se lista la página en el sitio de la línea.",
      type: "string",
      options: { list: seccionesPagina },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "principal",
      title: "Página principal de la sección",
      description: "Su texto abre la sección (p. ej. Sobre INDI, Recursos, Familias). Una por sección.",
      type: "boolean",
      initialValue: false,
    }),
    campoOrden(),
    defineField({ name: "resumen", title: "Resumen", description: "Para las tarjetas que llevan a la página.", type: "textoLargo" }),
    defineField({ name: "imagen", title: "Imagen", type: "imagenConTexto" }),
    defineField({ name: "cuerpo", title: "Cuerpo (español)", type: "cuerpo" }),
    defineField({ name: "cuerpoEn", title: "Cuerpo (inglés)", description: "Vacío = se muestra el español marcado como sin traducir.", type: "cuerpo" }),
    defineField({ name: "fuente", title: "Dirección en el sitio anterior", type: "url", readOnly: true }),
  ],
  orderings: [{ title: "Orden", name: "orden", by: [{ field: "seccion", direction: "asc" }, { field: "orden", direction: "asc" }] }],
  preview: {
    select: { title: "titulo.es", seccion: "seccion", media: "imagen" },
    prepare: ({ title, seccion, media }) => ({ title, subtitle: seccionesPagina.find((s) => s.value === seccion)?.title, media }),
  },
});

/* ───────────── Herramientas (PUMA, Cajas Mágicas, INDI…) ───────────── */

/** En Cognición Numérica cada herramienta tiene su página, con más datos que las tarjetas de Evaluación del desarrollo */
const soloConPagina = ({ document }: { document?: SanityDocument }) => document?.grupo !== "cognicion-numerica";

export const herramienta = defineType({
  name: "herramienta",
  title: "Herramienta",
  type: "document",
  fields: [
    defineField({ name: "nombre", title: "Nombre corto", description: "Ej.: PUMA, INDI, Cajas Mágicas", type: "string", validation: (r) => r.required() }),
    slug("nombre"),
    campoGrupo({ requerido: true }),
    campoOrden(),
    defineField({ name: "titulo", title: "Nombre completo", type: "texto", validation: (r) => r.required() }),
    defineField({ name: "etiqueta", title: "Qué tipo de herramienta es", description: "Ej.: Evaluación, Juegos y libro", type: "texto", hidden: soloConPagina }),
    defineField({ name: "bajada", title: "Presentación breve", description: `Abre la página y va en las tarjetas. ${POR_CONFIRMAR}`, type: "textoLargo", hidden: soloConPagina }),
    defineField({ name: "parrafos", title: "Texto", description: POR_CONFIRMAR, type: "array", of: [{ type: "textoLargo" }] }),
    defineField({
      name: "datos",
      title: "Datos principales",
      description: "La tarjeta al costado del texto. Ej.: Edades: 5 a 7 años",
      type: "array",
      hidden: soloConPagina,
      of: [
        defineArrayMember({
          type: "object",
          name: "dato",
          fields: [
            defineField({ name: "nombre", title: "Dato", type: "texto" }),
            defineField({ name: "valor", title: "Valor", type: "texto" }),
          ],
          preview: { select: { title: "nombre.es", subtitle: "valor.es" } },
        }),
      ],
    }),
    defineField({ name: "enlaces", title: "Enlaces", description: "El primero va como botón.", type: "array", of: [{ type: "enlaceBilingue" }] }),
    defineField({
      name: "imagen",
      title: "Imagen",
      description: "En PUMA, Matemáticas Monstruosas y Cajas Mágicas, vacía = la foto que ya tiene el sitio.",
      type: "image",
      options: { hotspot: true },
      hidden: soloConPagina,
      fields: [defineField({ name: "alt", title: "Texto alternativo", description: "Describe la imagen para quien no la ve.", type: "texto" })],
    }),
  ],
  orderings: [{ title: "Orden", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: { select: { title: "nombre", subtitle: "titulo.es", media: "imagen" } },
});

export const documentos = [configuracion, linea, persona, proyecto, herramienta, publicacion, entrada, difusion, recurso, institucion, pagina];
