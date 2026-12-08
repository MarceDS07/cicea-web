import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./env";

export default defineCliConfig({
  api: { projectId, dataset },
  // Dirección del Studio publicado: https://<studioHost>.sanity.studio
  studioHost: "cicea",
  // Identificador del Studio publicado (lo asigna Sanity en el primer `sanity deploy`)
  deployment: { appId: "ib9h505h6bhbenkisc8mf94h" },
});
