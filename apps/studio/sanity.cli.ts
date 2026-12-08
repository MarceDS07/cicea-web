import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./env";

export default defineCliConfig({
  api: { projectId, dataset },
  // Dirección del Studio publicado: https://<studioHost>.sanity.studio
  studioHost: "cicea",
});
