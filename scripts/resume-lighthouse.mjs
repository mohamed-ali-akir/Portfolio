// Résume les rapports Lighthouse (.lighthouseci/lhr-*.json) en tableau Markdown : médiane des scores par page.
// Dans GitHub Actions, le tableau est ajouté au résumé du job ($GITHUB_STEP_SUMMARY).
// Usage : node scripts/resume-lighthouse.mjs [dossier]   (par défaut : .lighthouseci)
import { readdir, readFile, appendFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const categories = [
  ["performance", "Performance"],
  ["accessibility", "Accessibilité"],
  ["best-practices", "Bonnes pratiques"],
  ["seo", "SEO"],
];

function mediane(valeurs) {
  const v = [...valeurs].sort((a, b) => a - b);
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
}

/** rapports : tableaux d'objets Lighthouse (lhr). Renvoie le tableau Markdown, ou null s'il n'y en a aucun. */
export function resumer(rapports) {
  if (rapports.length === 0) return null;
  const pages = new Map();
  for (const r of rapports) {
    const chemin = new URL(r.finalDisplayedUrl ?? r.finalUrl ?? r.requestedUrl).pathname;
    if (!pages.has(chemin)) pages.set(chemin, []);
    pages.get(chemin).push(r);
  }
  const lignes = [
    "### Lighthouse (médiane des passages, score sur 100)",
    "",
    `| Page | ${categories.map(([, nom]) => nom).join(" | ")} |`,
    `| --- | ${categories.map(() => "---:").join(" | ")} |`,
  ];
  for (const [chemin, liste] of [...pages].sort(([a], [b]) => a.localeCompare(b))) {
    const scores = categories.map(([id]) => {
      const valeurs = liste.map((r) => r.categories?.[id]?.score).filter((s) => typeof s === "number");
      return valeurs.length ? String(Math.round(mediane(valeurs) * 100)) : "–";
    });
    lignes.push(`| \`${chemin}\` | ${scores.join(" | ")} |`);
  }
  return lignes.join("\n") + "\n";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dossier = process.argv[2] ?? ".lighthouseci";
  const fichiers = (await readdir(dossier).catch(() => [])).filter((f) => /^lhr-.*\.json$/.test(f));
  const rapports = await Promise.all(fichiers.map(async (f) => JSON.parse(await readFile(join(dossier, f), "utf-8"))));
  const tableau = resumer(rapports);
  if (!tableau) {
    console.log(`Aucun rapport Lighthouse dans ${dossier}.`);
  } else {
    console.log(tableau);
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, tableau);
  }
}
