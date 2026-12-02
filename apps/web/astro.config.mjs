// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Dominio y ruta base: en local, la raíz de localhost. En GitHub Pages los define el workflow
// (SITE_URL=https://marceds07.github.io, BASE_PATH=/cicea-web). Con dominio propio, BASE_PATH queda vacío.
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
