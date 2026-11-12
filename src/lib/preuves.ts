// Construit la grille « compétences × réalisations » à partir des projets, des stages et du portfolio.
// C'est la seule source de vérité : la page /competences et le PDF l'utilisent toutes les deux.
import { getCollection } from "astro:content";
import { competences, preuvesPortfolio, type CodeCompetence } from "../data/competences";

export interface Realisation {
  id: string;
  titre: string;
  url: string;
  type: "projet" | "stage" | "portfolio";
  aVenir: boolean;
}

export interface Cellule {
  preuve: string | null;
  prevue: boolean; // compétence prévue mais pas encore prouvée (stage à venir)
}

export async function realisations(): Promise<Realisation[]> {
  const projets = (await getCollection("projets")).sort((a, b) => a.data.ordre - b.data.ordre);
  const stages = (await getCollection("stages")).sort((a, b) => a.data.ordre - b.data.ordre);
  return [
    ...projets.map((p) => ({
      id: p.id,
      titre: p.data.titre,
      url: `/projets/${p.id}`,
      type: "projet" as const,
      aVenir: false,
    })),
    ...stages.map((s) => ({
      id: `stage-${s.id}`,
      titre: `Stage ${s.data.entreprise.replace(/ \(.*\)$/, "")}`,
      url: `/stages#${s.id}`,
      type: "stage" as const,
      aVenir: s.data.statut === "a-venir",
    })),
    {
      id: preuvesPortfolio.id,
      titre: preuvesPortfolio.titre,
      url: preuvesPortfolio.url,
      type: "portfolio",
      aVenir: false,
    },
  ];
}

/** grille[code][idRealisation] = cellule */
export async function grille(): Promise<Record<CodeCompetence, Record<string, Cellule>>> {
  const projets = await getCollection("projets");
  const stages = await getCollection("stages");
  const resultat = {} as Record<CodeCompetence, Record<string, Cellule>>;
  for (const c of competences) resultat[c.code] = {};

  for (const p of projets)
    for (const { code, preuve } of p.data.competences) resultat[code][p.id] = { preuve, prevue: false };
  for (const s of stages) {
    for (const { code, preuve } of s.data.competences) resultat[code][`stage-${s.id}`] = { preuve, prevue: false };
    for (const code of s.data.competencesPrevues) resultat[code][`stage-${s.id}`] ??= { preuve: null, prevue: true };
  }
  for (const code of preuvesPortfolio.competences)
    resultat[code][preuvesPortfolio.id] = { preuve: preuvesPortfolio.detail[code] ?? "", prevue: false };
  return resultat;
}

/** Nombre de preuves réelles (hors « prévues ») pour une compétence. */
export function nombrePreuves(ligne: Record<string, Cellule>): number {
  return Object.values(ligne).filter((c) => c.preuve !== null).length;
}
