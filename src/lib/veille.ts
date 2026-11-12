// Lit le flux RSS de la veille au moment du build. Sans réseau, renvoie une liste vide
// et la page Veille affiche seulement le lien vers le site : le build ne casse jamais.
import { readFile } from "node:fs/promises";

export const URL_FLUX = "https://mohamed-ali-akir.github.io/veille-ia/flux.xml";

export interface ArticleVeille {
  titre: string;
  lien: string;
  date: Date | null;
  categories: string[];
}

const entites: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decoder(texte: string): string {
  return texte
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, e: string) => entites[e] ?? "")
    .trim();
}

function balise(bloc: string, nom: string): string[] {
  return [...bloc.matchAll(new RegExp(`<${nom}[^>]*>([\\s\\S]*?)</${nom}>`, "g"))].map((m) => decoder(m[1] ?? ""));
}

/** Analyse un flux RSS 2.0 (exporté pour les tests). */
export function analyserFlux(xml: string, limite = 5): ArticleVeille[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, bloc = ""]) => {
      const date = balise(bloc, "pubDate")[0];
      return {
        titre: balise(bloc, "title")[0] ?? "",
        lien: balise(bloc, "link")[0] ?? "",
        date: date ? new Date(date) : null,
        categories: balise(bloc, "category"),
      };
    })
    .filter((a) => a.titre && /^https?:\/\//.test(a.lien))
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0))
    .slice(0, limite);
}

export async function derniersArticles(limite = 5): Promise<ArticleVeille[]> {
  try {
    // VEILLE_FLUX_FICHIER permet de tester avec un fichier local.
    const fichier = process.env["VEILLE_FLUX_FICHIER"];
    const xml = fichier
      ? await readFile(fichier, "utf-8")
      : await (await fetch(URL_FLUX, { signal: AbortSignal.timeout(5000) })).text();
    return analyserFlux(xml, limite);
  } catch {
    return [];
  }
}
