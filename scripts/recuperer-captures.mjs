// Télécharge les captures des projets publics depuis GitHub et les range dans src/assets/projets/<id>/.
// Astro les convertit ensuite en WebP au build. La démo animée d'Efface-moi (GIF) est
// convertie en vidéo MP4 + WebM (beaucoup plus légère) si ffmpeg est installé.
// Usage : npm run captures
import { mkdir, writeFile, access } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const RAW = "https://raw.githubusercontent.com/mohamed-ali-akir";
const captures = {
  stagepilot: ["accueil", "tableau-de-bord", "a-valider", "candidatures", "suivi-vue", "statistiques-vue"].map(
    (n) => `${RAW}/stagepilot/main/docs/screenshots/${n}.png`,
  ),
  "lol-companion": ["accueil", "build", "stats"].map((n) => `${RAW}/lol-companion/main/docs/captures/${n}.png`),
};
const demoEffaceMoi = `${RAW}/efface-moi/main/docs/demo.gif`;

async function telecharger(url, destination) {
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`${reponse.status} pour ${url}`);
  await writeFile(destination, Buffer.from(await reponse.arrayBuffer()));
  console.log(`✓ ${destination}`);
}

for (const [id, urls] of Object.entries(captures)) {
  const dossier = join("src/assets/projets", id);
  await mkdir(dossier, { recursive: true });
  for (const url of urls) await telecharger(url, join(dossier, url.split("/").pop()));
}

// Démo d'Efface-moi : GIF → MP4 / WebM + image d'aperçu.
const dossierVideo = "public/videos";
await mkdir(dossierVideo, { recursive: true });
const gif = join(dossierVideo, "efface-moi-demo.gif");
await telecharger(demoEffaceMoi, gif);
try {
  const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);
  const pair = "scale=trunc(iw/2)*2:trunc(ih/2)*2";
  ff([
    "-i",
    gif,
    "-movflags",
    "+faststart",
    "-pix_fmt",
    "yuv420p",
    "-vf",
    pair,
    join(dossierVideo, "efface-moi-demo.mp4"),
  ]);
  ff([
    "-i",
    gif,
    "-c:v",
    "libvpx-vp9",
    "-b:v",
    "0",
    "-crf",
    "40",
    "-vf",
    pair,
    join(dossierVideo, "efface-moi-demo.webm"),
  ]);
  await mkdir("src/assets/projets/efface-moi", { recursive: true });
  ff(["-i", gif, "-vf", "select=eq(n\\,0)", "-frames:v", "1", "src/assets/projets/efface-moi/apercu.png"]);
  const { rm } = await import("node:fs/promises");
  await rm(gif);
  console.log("✓ démo Efface-moi convertie en vidéo");
} catch (erreur) {
  console.warn("ffmpeg indisponible : le GIF est conservé tel quel.", erreur.message);
  await access(gif);
}
