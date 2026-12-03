// Configuration Astro : site statique servi par GitHub Pages à la racine du domaine.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE, BASE } from "./site.config.mjs";

export default defineConfig({
  site: SITE,
  base: BASE || "/",
  trailingSlash: "ignore",
  output: "static",
  // La page d'impression sert uniquement à fabriquer le PDF : on l'exclut du sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes("/competences/impression") })],
  vite: { plugins: [tailwindcss()] },
});
