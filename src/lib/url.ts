// Préfixe les liens internes avec le chemin de base du site (ex. /Portfolio sur GitHub Pages).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** lien("/projets") → "/Portfolio/projets" ; les liens externes sont rendus tels quels. */
export const lien = (chemin: string) => (chemin.startsWith("/") ? `${BASE}${chemin}` : chemin);

/** Chemin de la page sans le préfixe : "/Portfolio/projets/" → "/projets". */
export const sansBase = (chemin: string) =>
  (chemin.startsWith(BASE) ? chemin.slice(BASE.length) : chemin).replace(/\/$/, "") || "/";
