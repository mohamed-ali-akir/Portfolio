// Petit serveur statique (sans dépendance) pour servir dist/ pendant les scripts de vérification.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { BASE } from "../site.config.mjs";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

async function trouver(racine, chemin) {
  // Le site est servi sous BASE (ex. /Portfolio), comme sur GitHub Pages.
  if (BASE && chemin.startsWith(BASE)) chemin = chemin.slice(BASE.length) || "/";
  else if (BASE) return null;
  const base = normalize(join(racine, decodeURIComponent(chemin.split("?")[0] ?? "/")));
  if (!base.startsWith(normalize(racine))) return null;
  for (const c of [base, join(base, "index.html"), `${base}.html`]) {
    try {
      if ((await stat(c)).isFile()) return c;
    } catch {
      /* suivant */
    }
  }
  return null;
}

export function servir(racine = "dist", port = 0) {
  const serveur = createServer(async (req, res) => {
    const fichier = await trouver(racine, req.url ?? "/");
    if (!fichier) {
      res.writeHead(404, { "Content-Type": types[".html"] });
      res.end(await readFile(join(racine, "404.html")).catch(() => "404"));
      return;
    }
    res.writeHead(200, { "Content-Type": types[extname(fichier)] ?? "application/octet-stream" });
    res.end(await readFile(fichier));
  });
  return new Promise((ok) =>
    serveur.listen(port, "127.0.0.1", () => {
      const { port: p } = serveur.address();
      ok({ url: `http://127.0.0.1:${p}${BASE}`, fermer: () => new Promise((f) => serveur.close(f)) });
    }),
  );
}
