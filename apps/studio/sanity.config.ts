import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { esESLocale } from "@sanity/locale-es-es";
import { schemaTypes } from "./schemaTypes";
import { estructura, plantillas, SINGLETON } from "./estructura";
import { dataset, projectId } from "./env";

export default defineConfig({
  name: "cicea",
  title: "CICEA",
  projectId,
  dataset,
  plugins: [structureTool({ structure: estructura }), visionTool(), esESLocale()],
  schema: {
    types: schemaTypes,
    // La configuración no se crea desde "Nuevo documento": hay una sola
    templates: (anteriores) => [...anteriores.filter((t) => t.schemaType !== SINGLETON), ...plantillas],
  },
  document: {
    actions: (acciones, { schemaType }) =>
      schemaType === SINGLETON ? acciones.filter((a) => a.action && ["publish", "discardChanges", "restore"].includes(a.action)) : acciones,
    // En "Nuevo documento" solo las plantillas generales; las de grupo se usan desde cada sección
    newDocumentOptions: (anteriores) => anteriores.filter((t) => !t.templateId.endsWith("-en-grupo")),
  },
});
