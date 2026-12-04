// Ouvre chaque page du site construit dans Chromium et échoue si la politique de sécurité du contenu
// (balise <meta http-equiv="content-security-policy">) est absente ou bloque une ressource du site.
// Usage : npm run build && npm run test:csp
import { readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { servir } from "./serveur.mjs";
import { lancer } from "./navigateur.mjs";

const pages = (await readdir("dist", { withFileTypes: true, recursive: true }))
  .filter((e) => e.isFile() && e.name.endsWith(".html"))
  .map(
    (e) =>
      "/" +
      relative("dist", join(e.parentPath, e.name))
        .replace(/index\.html$/, "")
        .replace(/\.html$/, ""),
  );

const { url, fermer } = await servir("dist");
const navigateur = await lancer();
const page = await navigateur.newPage();
// Chaque blocage par la CSP déclenche l'événement « securitypolicyviolation » : on les collecte tous.
await page.addInitScript(() => {
  window.__violations = [];
  document.addEventListener("securitypolicyviolation", (e) =>
    window.__violations.push(`${e.violatedDirective} : ${e.blockedURI || "contenu en ligne"}`),
  );
});

let erreurs = 0;
for (const chemin of pages) {
  await page.goto(url + chemin, { waitUntil: "networkidle" });
  const politique = await page.getAttribute('meta[http-equiv="content-security-policy"]', "content").catch(() => null);
  if (!politique || !politique.includes("default-src 'none'")) {
    erreurs++;
    console.log(`✗ ${chemin} : politique de sécurité du contenu absente ou trop permissive`);
  }
  const violations = await page.evaluate(() => [...new Set(window.__violations)]);
  for (const v of violations) {
    erreurs++;
    console.log(`✗ ${chemin} : ${v}`);
  }
}
await navigateur.close();
await fermer();
console.log(
  erreurs ? `\n${erreurs} problème(s) de CSP.` : `✓ ${pages.length} pages : CSP présente, aucune ressource bloquée.`,
);
process.exit(erreurs ? 1 : 0);
