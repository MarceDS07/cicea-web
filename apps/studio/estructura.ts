/**
 * Menú del Studio, separado por módulo:
 *   CICEA     lo del centro en general (configuración, líneas, entradas y publicaciones sin grupo)
 *   <grupo>   una sección por grupo con la misma forma: proyectos, equipo, publicaciones, entradas…
 *   Personas  el directorio completo (una ficha por persona, compartida entre grupos)
 * Lo que se crea dentro de un grupo ya nace asignado a ese grupo (plantillas de `plantillas`).
 */
import type { StructureBuilder, StructureResolver } from "sanity/structure";
import type { Template } from "sanity";
import { groups } from "@cicea/design-tokens/groups";
import { tiposEntrada } from "./schemaTypes/documentos";

export const SINGLETON = "configuracion";

/** Tipos que se cargan por grupo y cómo se guarda el grupo en cada uno. `solo`: los grupos que lo usan (sin él, todos) */
const porGrupo: { tipo: string; titulo: string; campo: "grupo" | "grupos" | "participaciones"; solo?: string[] }[] = [
  { tipo: "proyecto", titulo: "Proyectos", campo: "grupo" },
  { tipo: "herramienta", titulo: "Herramientas", campo: "grupo", solo: ["cognicion-numerica", "evaluacion-desarrollo"] },
  { tipo: "persona", titulo: "Equipo", campo: "participaciones" },
  { tipo: "publicacion", titulo: "Publicaciones", campo: "grupos" },
  { tipo: "entrada", titulo: "Entradas", campo: "grupos" },
  { tipo: "difusion", titulo: "Difusión", campo: "grupos" },
  { tipo: "recurso", titulo: "Recursos", campo: "grupo" },
  { tipo: "institucion", titulo: "Instituciones", campo: "grupo" },
  { tipo: "pagina", titulo: "Páginas", campo: "grupo" },
];

const filtro = {
  grupo: "grupo == $g",
  grupos: "$g in grupos",
  participaciones: "$g in participaciones[].grupo",
} as const;

/** Plantillas "nuevo documento en este grupo" */
export const plantillas: Template[] = porGrupo.map(({ tipo, titulo, campo }) => ({
  id: `${tipo}-en-grupo`,
  title: `${titulo} del grupo`,
  schemaType: tipo,
  parameters: [{ name: "grupo", type: "string" }],
  value: ({ grupo }: { grupo: string }) =>
    campo === "grupo"
      ? { grupo }
      : campo === "grupos"
        ? { grupos: [grupo] }
        : { participaciones: [{ _type: "participacion", _key: "p1", grupo, categoria: "investigacion" }] },
}));

const lista = (S: StructureBuilder, tipo: string, titulo: string, filter: string, params: Record<string, unknown> = {}, plantilla?: { id: string; params: Record<string, unknown> }) =>
  S.documentTypeList(tipo)
    .title(titulo)
    .filter(`_type == $tipo && ${filter}`)
    .params({ tipo, ...params })
    .initialValueTemplates(plantilla ? [S.initialValueTemplateItem(plantilla.id, plantilla.params)] : []);

const seccionCicea = (S: StructureBuilder) =>
  S.listItem()
    .title("CICEA")
    .id("cicea")
    .child(
      S.list()
        .title("CICEA · el centro")
        .items([
          S.listItem().title("Configuración").id(SINGLETON).child(S.document().schemaType(SINGLETON).documentId(SINGLETON)),
          S.documentTypeListItem("linea").title("Líneas de investigación"),
          S.divider(),
          ...tiposEntrada.map((t) =>
            S.listItem()
              .title(({ noticia: "Noticias", blog: "Blog", actividad: "Actividades", formacion: "Cursos" } as Record<string, string>)[t.value] ?? t.title)
              .id(`cicea-${t.value}`)
              .child(lista(S, "entrada", t.title, "tipo == $t && count(coalesce(grupos, [])) == 0", { t: t.value })),
          ),
          S.listItem()
            .title("Publicaciones generales")
            .id("cicea-publicaciones")
            .child(lista(S, "publicacion", "Publicaciones sin grupo", "count(coalesce(grupos, [])) == 0")),
        ]),
    );

const seccionGrupo = (S: StructureBuilder, g: (typeof groups)[number]) =>
  S.listItem()
    .title(g.es)
    .id(g.id)
    .child(
      S.list()
        .title(g.es)
        .items(
          porGrupo.filter(({ solo }) => !solo || solo.includes(g.id)).map(({ tipo, titulo, campo }) =>
            S.listItem()
              .title(titulo)
              .id(`${g.id}-${tipo}`)
              .schemaType(tipo)
              .child(lista(S, tipo, `${titulo} · ${g.es}`, filtro[campo], { g: g.id }, { id: `${tipo}-en-grupo`, params: { grupo: g.id } })),
          ),
        ),
    );

export const estructura: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      seccionCicea(S),
      S.divider(),
      ...groups.map((g) => seccionGrupo(S, g)),
      S.divider(),
      S.documentTypeListItem("persona").title("Personas (todas)"),
    ]);
