// Vérifie tous les liens internes (pages, ancres, images, fichiers) du site construit.
// Avec --externe, vérifie aussi les liens vers d'autres sites (nécessite internet).
// Usage : npm run build && npm run test:liens
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { SITE, BASE } from "../site.config.mjs";

const externe = process.argv.includes("--externe");
const fichiers = (await readdir("dist", { withFileTypes: true, recursive: true }))
  .filter((e) => e.isFile() && e.name.endsWith(".html"))
  .map((e) => join(e.parentPath, e.name));

const ids = new Map(); // page -> ensemble des id
const liens = []; // { source, cible }
for (const f of fichiers) {
  const html = await readFile(f, "utf-8");
  const page =
    BASE +
    "/" +
    relative("dist", f)
      .replace(/index\.html$/, "")
      .replace(/\.html$/, "");
  ids.set(page.replace(/\/$/, "") || "/", new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const m of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) liens.push({ source: page, cible: m[1] });
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g))
    for (const part of m[1].split(",")) liens.push({ source: page, cible: part.trim().split(" ")[0] });
}

async function existe(chemin) {
  if (BASE) {
    // Sur GitHub Pages, le site est servi sous BASE : un lien interne sans ce préfixe est cassé.
    if (!chemin.startsWith(BASE)) return false;
    chemin = chemin.slice(BASE.length) || "/";
  }
  const base = join("dist", decodeURIComponent(chemin)).replace(/\/$/, "");
  for (const c of [base, join(base, "index.html"), `${base}.html`]) {
    try {
      if ((await stat(c)).isFile()) return true;
    } catch {
      /* suivant */
    }
  }
  return false;
}

let erreurs = 0;
const externes = new Set();
for (const { source, cible } of liens) {
  if (/^(mailto:|tel:|data:|javascript:)/.test(cible)) continue;
  if (/^https?:\/\//.test(cible)) {
    if (cible.startsWith(`${SITE}${BASE}/`)) {
      // lien absolu vers ce site (canonique, og:image…) : on vérifie le fichier local
      if (!(await existe(new URL(cible).pathname))) {
        erreurs++;
        console.log(`✗ ${source} → ${cible}`);
      }
    } else externes.add(cible);
    continue;
  }
  const [chemin, ancre] = cible.split("#");
  const page = chemin ? new URL(chemin, `http://x${source}`).pathname : source;
  if (chemin && !(await existe(page))) {
    erreurs++;
    console.log(`✗ ${source} → ${cible} (fichier introuvable)`);
    continue;
  }
  if (ancre && !ids.get(page.replace(/\/$/, "") || "/")?.has(ancre)) {
    erreurs++;
    console.log(`✗ ${source} → ${cible} (ancre introuvable)`);
  }
}

if (externe) {
  for (const lien of externes) {
    try {
      const r = await fetch(lien, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
        headers: { "User-Agent": "Mozilla/5.0 (verification de liens)" },
      });
      // LinkedIn répond 999 aux robots : ce n'est pas un lien mort.
      if (!r.ok && r.status !== 999) {
        erreurs++;
        console.log(`✗ ${lien} : ${r.status}`);
      }
    } catch (e) {
      erreurs++;
      console.log(`✗ ${lien} : ${e.message}`);
    }
  }
}
console.log(
  erreurs
    ? `\n${erreurs} lien(s) cassé(s).`
    : `✓ ${liens.length} liens internes vérifiés${externe ? ` et ${externes.size} liens externes` : ""} : aucun lien mort.`,
);
process.exit(erreurs ? 1 : 0);
