/**
 * Tipos compartidos: textos en español e inglés, enlaces, cuerpo de artículos y grupos de CICEA.
 * Español es obligatorio; inglés vacío = sin traducir (el sitio lo indica, no mezcla idiomas en silencio).
 */
import { defineArrayMember, defineField, defineType } from "sanity";
import { groups } from "@cicea/design-tokens/groups";

/** Opciones del campo `grupo`: los mismos ids que usa el sitio (`data-group`) */
export const opcionesGrupo = groups.map((g) => ({ title: g.es, value: g.id }));

export const campoGrupo = (opts: { name?: string; title?: string; requerido?: boolean } = {}) =>
  defineField({
    name: opts.name ?? "grupo",
    title: opts.title ?? "Grupo",
    type: "string",
    options: { list: opcionesGrupo, layout: "dropdown" },
    validation: opts.requerido ? (r) => r.required() : undefined,
  });

export const campoGrupos = () =>
  defineField({
    name: "grupos",
    title: "Grupos",
    description: "Vacío = contenido de CICEA en general.",
    type: "array",
    of: [{ type: "string" }],
    options: { list: opcionesGrupo, layout: "grid" },
  });

/** Orden manual dentro de una lista (p. ej. publicaciones del mismo año). Menor = antes. */
export const campoOrden = () =>
  defineField({ name: "orden", title: "Orden", description: "Menor = aparece antes (entre elementos del mismo año o lista).", type: "number" });

export const texto = defineType({
  name: "texto",
  title: "Texto corto",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "es", title: "Español", type: "string", validation: (r) => r.required() }),
    defineField({ name: "en", title: "Inglés", type: "string" }),
  ],
  preview: { select: { title: "es", subtitle: "en" } },
});

export const textoLargo = defineType({
  name: "textoLargo",
  title: "Texto",
  type: "object",
  fields: [
    defineField({ name: "es", title: "Español", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "en", title: "Inglés", type: "text", rows: 4 }),
  ],
  preview: { select: { title: "es", subtitle: "en" } },
});

export const enlace = defineType({
  name: "enlace",
  title: "Enlace",
  type: "object",
  fields: [
    defineField({ name: "texto", title: "Texto", type: "string", validation: (r) => r.required() }),
    defineField({ name: "url", title: "Dirección", type: "url", validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto", "tel"] }) }),
  ],
  preview: { select: { title: "texto", subtitle: "url" } },
});

export const imagenConTexto = defineType({
  name: "imagenConTexto",
  title: "Imagen",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({ name: "alt", title: "Texto alternativo", description: "Describe la imagen para quien no la ve.", type: "string" }),
    defineField({ name: "leyenda", title: "Leyenda", type: "string" }),
  ],
});

/** Cuerpo de artículos y actividades */
export const cuerpo = defineType({
  name: "cuerpo",
  title: "Cuerpo",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Párrafo", value: "normal" },
        { title: "Título 2", value: "h2" },
        { title: "Título 3", value: "h3" },
        { title: "Título 4", value: "h4" },
        { title: "Cita", value: "blockquote" },
      ],
      lists: [
        { title: "Viñetas", value: "bullet" },
        { title: "Numerada", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Negrita", value: "strong" },
          { title: "Cursiva", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Enlace",
            type: "object",
            fields: [defineField({ name: "href", title: "Dirección", type: "url", validation: (r) => r.uri({ scheme: ["http", "https", "mailto", "tel"] }) })],
          },
        ],
      },
    }),
    defineArrayMember({ type: "imagenConTexto" }),
  ],
});

export const comunes = [texto, textoLargo, enlace, imagenConTexto, cuerpo];
