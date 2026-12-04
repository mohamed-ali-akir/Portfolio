// Vérifie qu'aucun PDF publié ne contient de numéro de téléphone ni d'adresse e-mail,
// ni dans le texte, ni dans les liens (mailto:, tel:), ni dans les métadonnées.
// Le CV en ligne est une version sans coordonnées : ce contrôle empêche d'en republier une complète par erreur.
// Usage : npm run test:pdf (lit public/, donc utilisable avant le build).
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const DOSSIER = "public";
const motifs = [
  { nom: "numéro de téléphone", regex: /(?:\+33[\s.]?|\b0)[1-9](?:[\s.-]?\d{2}){4}\b/ },
  { nom: "adresse e-mail", regex: /[\w.+-]+@[\w-]+\.[\w.-]+/ },
  { nom: "lien mailto: ou tel:", regex: /\b(?:mailto|tel):/i },
];

const fichiers = (await readdir(DOSSIER, { withFileTypes: true, recursive: true }))
  .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".pdf"))
  .map((e) => join(e.parentPath, e.name));

let erreurs = 0;
for (const fichier of fichiers) {
  const pdf = await getDocument({ data: new Uint8Array(await readFile(fichier)), verbosity: 0 }).promise;
  const morceaux = [JSON.stringify((await pdf.getMetadata()).info)];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    morceaux.push((await page.getTextContent()).items.map((i) => i.str ?? "").join(" "));
    for (const a of await page.getAnnotations()) morceaux.push(a.url ?? a.unsafeUrl ?? "");
  }
  const contenu = morceaux.join("\n");
  for (const { nom, regex } of motifs) {
    if (regex.test(contenu)) {
      erreurs++;
      console.log(`✗ ${fichier} contient : ${nom}`);
    }
  }
}

if (erreurs > 0) {
  console.log(`\n${erreurs} problème(s) : publie une version du document sans coordonnées personnelles.`);
  process.exit(1);
}
console.log(`✓ ${fichiers.length} PDF vérifié(s) : ni téléphone, ni e-mail.`);
