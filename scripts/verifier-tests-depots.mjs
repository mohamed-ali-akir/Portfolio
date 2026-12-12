// Vérifie que le champ testsAutomatises de chaque projet est le nombre publié par son dépôt.
//
// node scripts/verifier-tests-depots.mjs            : compare, code de sortie 1 au moindre écart
// node scripts/verifier-tests-depots.mjs --corriger : réécrit les champs avec les nombres des dépôts
//
// Chaque source nomme un fichier du dépôt et des expressions dont le premier groupe capture un
// nombre ; chaque expression doit trouver exactement une occurrence, et le total est leur somme.
// Un projet qui a un champ testsAutomatises sans source échoue : un chiffre doit avoir une preuve.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const PROPRIETAIRE = "mohamed-ali-akir";
const DOSSIER = "src/content/projets";

export const SOURCES = {
  "efface-moi": { fichier: "AUDIT.md", motifs: [/Pest \*\*(\d+) tests verts/, /Vitest \*\*(\d+) tests verts/] },
  hwei: {
    fichier: "README.md",
    motifs: [
      /\| Backend Spring Boot \| (\d+)/,
      /\| Desktop React \| (\d+)/,
      /\| Desktop Rust\/Tauri \| (\d+)/,
      /\| HweiCore Swift \| (\d+)/,
    ],
  },
  InfotoolsSite: { fichier: "README.md", motifs: [/(\d+) tests, \d+ assertions/] },
  infotools: { fichier: "README.md", motifs: [/^(\d+) tests : /m] },
  "lol-coach-ia": { fichier: "README.md", motifs: [/pytest -q\s+# (\d+) tests/] },
  stagepilot: { fichier: "README.md", motifs: [/# (\d+) tests Pest/] },
  triage: { fichier: "README.md", motifs: [/(\d+) cas de test \(/] },
  "veille-ia": { fichier: "README.md", motifs: [/\*\*(\d+) tests Python\*\*/, /\*\*(\d+) tests Node\*\*/] },
  "Warehouse-Optimizer": {
    fichier: "README.md",
    motifs: [/\*\*(\d+) tests Python\*\*/, /\*\*(\d+) tests du\s+front\*\*/],
  },
};

/** Somme des nombres capturés ; lève une erreur si un motif ne trouve pas exactement une occurrence. */
export function total(texte, motifs) {
  return motifs.reduce((somme, motif) => {
    const global = new RegExp(motif.source, motif.flags.includes("g") ? motif.flags : motif.flags + "g");
    const trouves = [...texte.matchAll(global)];
    if (trouves.length !== 1) throw new Error(`${motif} : ${trouves.length} occurrence(s) au lieu d'une`);
    return somme + Number(trouves[0][1]);
  }, 0);
}

/** Lit depot et testsAutomatises dans l'en-tête d'un fichier de projet. */
export function lireEntete(texte) {
  const depot = texte.match(/^depot: (.+)$/m)?.[1].trim();
  const tests = texte.match(/^testsAutomatises: (\d+)$/m)?.[1];
  return { depot, tests: tests === undefined ? undefined : Number(tests) };
}

export function remplacerTests(texte, nombre) {
  return texte.replace(/^testsAutomatises: \d+$/m, `testsAutomatises: ${nombre}`);
}

/** Nombres de tests cités dans la partie anglaise (après « en: ») absents de la partie française. */
export function nombresSansTraduction(texte) {
  const coupure = texte.search(/^en:$/m);
  if (coupure < 0) return [];
  const francais = new Set(texte.slice(0, coupure).match(/\d+/g) ?? []);
  const anglais = [...texte.slice(coupure).matchAll(/(\d+) (?:[A-Za-z]+ ){0,2}tests?\b/g)].map((m) => m[1]);
  return anglais.filter((n) => !francais.has(n));
}

async function lireDepot(depot, fichier) {
  const url = `https://raw.githubusercontent.com/${PROPRIETAIRE}/${depot}/HEAD/${fichier}`;
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`${url} : HTTP ${reponse.status}`);
  return reponse.text();
}

async function main() {
  const corriger = process.argv.includes("--corriger");
  const ecarts = [];
  for (const nom of (await readdir(DOSSIER)).filter((n) => n.endsWith(".md")).sort()) {
    const chemin = join(DOSSIER, nom);
    const texte = await readFile(chemin, "utf8");
    const { depot, tests } = lireEntete(texte);
    for (const n of nombresSansTraduction(texte))
      ecarts.push(`${nom} : ${n} tests en anglais, absent du texte français`);
    if (tests === undefined) continue;
    const source = SOURCES[depot];
    if (!source) {
      ecarts.push(`${nom} : ${tests} tests sans source dans SOURCES (dépôt ${depot})`);
      continue;
    }
    let attendu;
    try {
      attendu = total(await lireDepot(depot, source.fichier), source.motifs);
    } catch (erreur) {
      ecarts.push(`${nom} : ${depot}/${source.fichier} illisible (${erreur.message})`);
      continue;
    }
    if (attendu === tests) {
      console.log(`ok      ${nom} : ${tests}`);
    } else if (corriger) {
      await writeFile(chemin, remplacerTests(texte, attendu));
      console.log(`corrigé ${nom} : ${tests} -> ${attendu}`);
    } else {
      ecarts.push(`${nom} : ${tests} dans le portfolio, ${attendu} dans ${depot}/${source.fichier}`);
    }
  }
  for (const ecart of ecarts) console.error(`écart   ${ecart}`);
  process.exitCode = ecarts.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
