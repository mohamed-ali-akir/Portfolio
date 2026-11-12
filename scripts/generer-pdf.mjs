// Génère le tableau de synthèse en PDF à partir de la page /competences/impression du site construit.
// Usage : npm run build && npm run pdf   (le PDF est écrit dans public/documents/ ET dist/documents/)
import { copyFile, mkdir } from "node:fs/promises";
import { servir } from "./serveur.mjs";
import { lancer } from "./navigateur.mjs";

const { url, fermer } = await servir("dist");
const navigateur = await lancer();
const page = await navigateur.newPage();
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.goto(`${url}/competences/impression`, { waitUntil: "networkidle" });
await mkdir("public/documents", { recursive: true });
const sortie = "public/documents/tableau-de-synthese.pdf";
await page.pdf({ path: sortie, format: "A4", landscape: true, printBackground: true, preferCSSPageSize: true });
await mkdir("dist/documents", { recursive: true });
await copyFile(sortie, "dist/documents/tableau-de-synthese.pdf");
await navigateur.close();
await fermer();
console.log(`✓ ${sortie}`);
