// Lance axe-core (WCAG 2.2 A et AA) sur toutes les pages du site construit, en thème clair et sombre,
// et vérifie qu'aucune page ne défile horizontalement sur mobile (360 px).
// Usage : npm run build && npm run test:a11y
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { createRequire } from "node:module";
import { servir } from "./serveur.mjs";
import { lancer } from "./navigateur.mjs";

const axeSource = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf-8");

async function pagesHtml(dossier) {
  const entrees = await readdir(dossier, { withFileTypes: true, recursive: true });
  return entrees
    .filter((e) => e.isFile() && e.name.endsWith(".html"))
    .map(
      (e) =>
        "/" +
        relative("dist", join(e.parentPath, e.name))
          .replace(/index\.html$/, "")
          .replace(/\.html$/, ""),
    )
    .filter((p) => !p.startsWith("/competences/impression"));
}

const { url, fermer } = await servir("dist");
const navigateur = await lancer();
const pages = await pagesHtml("dist");
let erreurs = 0;
for (const theme of ["light", "dark"]) {
  for (const largeur of [1280, 360]) {
    // bypassCSP : la CSP du site bloquerait l'injection d'axe-core (c'est son rôle) ; `npm run test:csp` la teste à part.
    const contexte = await navigateur.newContext({
      colorScheme: theme,
      viewport: { width: largeur, height: 800 },
      bypassCSP: true,
    });
    const page = await contexte.newPage();
    for (const chemin of pages) {
      await page.goto(url + chemin, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axeSource });
      const { violations } = await page.evaluate(() =>
        // @ts-expect-error axe est injecté dans la page
        axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }),
      );
      for (const v of violations) {
        erreurs++;
        console.log(`✗ [${theme} ${largeur}px] ${chemin} : ${v.id} (${v.impact}) ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(" ")}`);
      }
      const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (debordement > 0) {
        erreurs++;
        console.log(`✗ [${theme} ${largeur}px] ${chemin} : défilement horizontal de ${debordement} px`);
      }
    }
    await contexte.close();
  }
}
await navigateur.close();
await fermer();
console.log(
  erreurs
    ? `\n${erreurs} problème(s) d'accessibilité.`
    : `✓ ${pages.length} pages × 2 thèmes × 2 largeurs : 0 erreur axe-core.`,
);
process.exit(erreurs ? 1 : 0);
