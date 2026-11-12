// Repère les « [À COMPLÉTER : ...] » dans un texte pour les afficher en évidence.
export type Segment = { texte: string; aCompleter: boolean };

export function segments(texte: string): Segment[] {
  return texte
    .split(/(\[À COMPLÉTER[^\]]*\])/)
    .filter(Boolean)
    .map((t) => ({ texte: t, aCompleter: t.startsWith("[À COMPLÉTER") }));
}

export const estACompleter = (texte: string) => texte.includes("[À COMPLÉTER");

export const dateFr = (d: Date) =>
  d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
