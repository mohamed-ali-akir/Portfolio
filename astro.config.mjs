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
  // Aucun bloc de code dans le contenu : la coloration Shiki (styles en ligne, incompatibles avec la CSP) est coupée.
  markdown: { syntaxHighlight: false },
  // Politique de sécurité du contenu, écrite dans une balise <meta> (GitHub Pages n'envoie pas d'en-têtes).
  // Tout est interdit par défaut ; seuls les fichiers du site sont autorisés, et les scripts et styles
  // doivent correspondre à une empreinte calculée au build. `npm run test:csp` vérifie chaque page.
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        // data: couvre les petites polices que Vite intègre directement dans la feuille de style.
        "font-src 'self' data:",
        "media-src 'self'",
        // Requêtes vers le site lui-même uniquement (Lighthouse lit ainsi robots.txt) ; aucun autre serveur.
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
  // La page d'impression sert uniquement à fabriquer le PDF : on l'exclut du sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes("/competences/impression") })],
  vite: { plugins: [tailwindcss()] },
});
