// Les 14 compétences du référentiel BTS SIO (2020), option SLAM.
// Les codes servent partout : contenu des projets, filtres, grille et PDF.

export const blocs = [
  { id: "B1", nom: "Support et mise à disposition de services informatiques", court: "Bloc 1 · Support" },
  { id: "B2", nom: "Conception et développement d'applications (SLAM)", court: "Bloc 2 · Développement" },
  { id: "B3", nom: "Cybersécurité des services informatiques (SLAM)", court: "Bloc 3 · Cybersécurité" },
] as const;

export type BlocId = (typeof blocs)[number]["id"];

export const competences = [
  { code: "B1.1", bloc: "B1", libelle: "Gérer le patrimoine informatique" },
  { code: "B1.2", bloc: "B1", libelle: "Répondre aux incidents et aux demandes d'assistance et d'évolution" },
  { code: "B1.3", bloc: "B1", libelle: "Développer la présence en ligne de l'organisation" },
  { code: "B1.4", bloc: "B1", libelle: "Travailler en mode projet" },
  { code: "B1.5", bloc: "B1", libelle: "Mettre à disposition des utilisateurs un service informatique" },
  { code: "B1.6", bloc: "B1", libelle: "Organiser son développement professionnel" },
  { code: "B2.1", bloc: "B2", libelle: "Concevoir et développer une solution applicative" },
  { code: "B2.2", bloc: "B2", libelle: "Assurer la maintenance corrective ou évolutive d'une solution applicative" },
  { code: "B2.3", bloc: "B2", libelle: "Gérer les données" },
  { code: "B3.1", bloc: "B3", libelle: "Protéger les données à caractère personnel" },
  { code: "B3.2", bloc: "B3", libelle: "Préserver l'identité numérique de l'organisation" },
  { code: "B3.3", bloc: "B3", libelle: "Sécuriser les équipements et les usages des utilisateurs" },
  {
    code: "B3.4",
    bloc: "B3",
    libelle:
      "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données de l'organisation face à des cyberattaques",
  },
  { code: "B3.5", bloc: "B3", libelle: "Cybersécuriser une solution applicative et son développement" },
] as const satisfies readonly { code: string; bloc: BlocId; libelle: string }[];

export type CodeCompetence = (typeof competences)[number]["code"];
export const codesCompetences = competences.map((c) => c.code) as [CodeCompetence, ...CodeCompetence[]];

export function competence(code: CodeCompetence) {
  const c = competences.find((x) => x.code === code);
  if (!c) throw new Error(`Compétence inconnue : ${code}`);
  return c;
}

/** Preuves qui ne sont ni un projet ni un stage : le portfolio lui-même. */
export const preuvesPortfolio = {
  id: "portfolio",
  titre: "Ce portfolio",
  url: "/a-propos#ce-site",
  competences: ["B1.3", "B1.6", "B3.2"] as CodeCompetence[],
  detail: {
    "B1.3": "Site personnel publié et référencé (sitemap, Open Graph)",
    "B1.6": "Présentation de mon parcours, de ma veille et de mes réalisations",
    "B3.2":
      "Identité professionnelle maîtrisée : aucun traceur, e-mail protégé, ni téléphone ni e-mail dans le CV en ligne (contrôlé à chaque build)",
  } as Partial<Record<CodeCompetence, string>>,
};
