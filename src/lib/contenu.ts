// Projets et stages dans la langue de la page. Le résultat garde la forme d'une entrée de collection :
// les composants lisent `data.resume`, `data.captures[i].alt`… sans savoir quelle langue ils affichent.
import { getCollection, type CollectionEntry } from "astro:content";
import type { Langue } from "../i18n/langue";

type Projet = CollectionEntry<"projets">;
type Stage = CollectionEntry<"stages">;

export function localiserProjet(p: Projet, lang: Langue): Projet {
  if (lang === "fr") return p;
  const { en, ...fr } = p.data;
  return {
    ...p,
    data: {
      ...fr,
      en,
      type: en.type,
      resume: en.resume,
      besoin: en.besoin,
      fonctionnalites: en.fonctionnalites,
      choixTechniques: en.choixTechniques,
      securite: en.securite,
      qualite: en.qualite,
      captures: fr.captures.map((c, i) => ({ ...c, alt: en.captures[i] ?? c.alt })),
      video: fr.video && { ...fr.video, alt: en.video ?? fr.video.alt },
      competences: fr.competences.map((c) => ({ ...c, preuve: en.preuves[c.code] ?? c.preuve })),
    },
  };
}

export function localiserStage(s: Stage, lang: Langue): Stage {
  if (lang === "fr") return s;
  const { en, ...fr } = s.data;
  return {
    ...s,
    data: {
      ...fr,
      en,
      entreprise: en.entreprise ?? fr.entreprise,
      poste: en.poste,
      periode: en.periode,
      missions: en.missions,
      lienPublic: fr.lienPublic && { ...fr.lienPublic, libelle: en.lienPublic ?? fr.lienPublic.libelle },
      competences: fr.competences.map((c) => ({ ...c, preuve: en.preuves[c.code] ?? c.preuve })),
    },
  };
}

/** Projets triés par ordre d'affichage, dans la langue voulue. */
export async function projets(lang: Langue): Promise<Projet[]> {
  return (await getCollection("projets"))
    .sort((a, b) => a.data.ordre - b.data.ordre)
    .map((p) => localiserProjet(p, lang));
}

/** Stages triés par ordre d'affichage, dans la langue voulue. */
export async function stages(lang: Langue): Promise<Stage[]> {
  return (await getCollection("stages"))
    .sort((a, b) => a.data.ordre - b.data.ordre)
    .map((s) => localiserStage(s, lang));
}
