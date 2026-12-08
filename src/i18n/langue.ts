// Langues du site : le français à la racine, l'anglais sous /en/.
// Chaque page de src/pages/[...lang]/ est générée deux fois (lang absent = français, lang = "en").
// La langue d'une page se déduit toujours de son adresse : aucun composant n'a besoin qu'on la lui passe.
import { lien, sansBase } from "../lib/url";

export type Langue = "fr" | "en";
export const langues = ["fr", "en"] as const satisfies readonly Langue[];

/** Pour les pages de src/pages/[...lang]/ : une version française (racine) et une version anglaise. */
export const cheminsLangues = () => [{ params: { lang: undefined } }, { params: { lang: "en" } }];

/** Chemin sans la base ni le préfixe de langue : « /en/projets » et « /projets » donnent « /projets ». */
export function cheminNeutre(pathname: string): string {
  const chemin = sansBase(pathname);
  return chemin === "/en" ? "/" : chemin.startsWith("/en/") ? chemin.slice(3) : chemin;
}

export function langue(url: URL): Langue {
  const chemin = sansBase(url.pathname);
  return chemin === "/en" || chemin.startsWith("/en/") ? "en" : "fr";
}

/** Lien interne dans la langue voulue : lienL("en", "/projets") → « /Portfolio/en/projets ». */
export function lienL(lang: Langue, chemin: string): string {
  if (lang === "fr" || !chemin.startsWith("/")) return lien(chemin);
  if (chemin === "/") return lien("/en/");
  return lien(/^\/[?#]/.test(chemin) ? `/en/${chemin.slice(1)}` : `/en${chemin}`);
}

export const localeIntl = { fr: "fr-FR", en: "en-GB" } as const satisfies Record<Langue, string>;
export const localeOg = { fr: "fr_FR", en: "en_GB" } as const satisfies Record<Langue, string>;

export const formaterDate = (lang: Langue, d: Date) =>
  d.toLocaleDateString(localeIntl[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });

/** Comparaison de chaînes dans l'ordre alphabétique de la langue. */
export const comparer = (lang: Langue) => (a: string, b: string) => a.localeCompare(b, lang);
