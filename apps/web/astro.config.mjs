// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Dominio y ruta base: en local, la raíz de localhost. En el servidor los define el Dockerfile
// (SITE_URL=https://cicea.ei.udelar.edu.uy, BASE_PATH vacío). BASE_PATH sirve para alojarlo en una subcarpeta.
const SITE = process.env.SITE_URL ?? "http://localhost:4321";
const BASE = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

export default defineConfig({
  site: SITE,
  base: BASE || "/",
  output: "static",
  trailingSlash: "ignore",
  // Redirecciones: son páginas en src/pages (no `redirects` de Astro, que no antepone la ruta base de GitHub Pages)
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "es", locales: { es: "es-UY", en: "en" } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
