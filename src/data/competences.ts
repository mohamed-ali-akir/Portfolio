import type { Langue } from "../i18n/langue";
// Les 14 compétences du référentiel BTS SIO (2020), option SLAM.
// Les libellés anglais (libelleEn) sont une traduction : le référentiel officiel n'existe qu'en français.
// Les codes servent partout : contenu des projets, filtres, grille et PDF.

export const blocs = [
  {
    id: "B1",
    nom: "Support et mise à disposition de services informatiques",
    court: "Bloc 1 · Support",
    nomEn: "IT support and service provision",
    courtEn: "Block 1 · Support",
  },
  {
    id: "B2",
    nom: "Conception et développement d'applications (SLAM)",
    court: "Bloc 2 · Développement",
    nomEn: "Application design and development (SLAM)",
    courtEn: "Block 2 · Development",
  },
  {
    id: "B3",
    nom: "Cybersécurité des services informatiques (SLAM)",
    court: "Bloc 3 · Cybersécurité",
    nomEn: "Cybersecurity of IT services (SLAM)",
    courtEn: "Block 3 · Cybersecurity",
  },
] as const;

export type BlocId = (typeof blocs)[number]["id"];

export const competences = [
  { code: "B1.1", bloc: "B1", libelle: "Gérer le patrimoine informatique", libelleEn: "Manage IT assets" },
  {
    code: "B1.2",
    bloc: "B1",
    libelle: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
    libelleEn: "Respond to incidents and to support and change requests",
  },
  {
    code: "B1.3",
    bloc: "B1",
    libelle: "Développer la présence en ligne de l'organisation",
    libelleEn: "Develop the organisation's online presence",
  },
  { code: "B1.4", bloc: "B1", libelle: "Travailler en mode projet", libelleEn: "Work in project mode" },
  {
    code: "B1.5",
    bloc: "B1",
    libelle: "Mettre à disposition des utilisateurs un service informatique",
    libelleEn: "Make an IT service available to users",
  },
  {
    code: "B1.6",
    bloc: "B1",
    libelle: "Organiser son développement professionnel",
    libelleEn: "Organise one's professional development",
  },
  {
    code: "B2.1",
    bloc: "B2",
    libelle: "Concevoir et développer une solution applicative",
    libelleEn: "Design and develop a software solution",
  },
  {
    code: "B2.2",
    bloc: "B2",
    libelle: "Assurer la maintenance corrective ou évolutive d'une solution applicative",
    libelleEn: "Provide corrective or evolutive maintenance of a software solution",
  },
  { code: "B2.3", bloc: "B2", libelle: "Gérer les données", libelleEn: "Manage data" },
  {
    code: "B3.1",
    bloc: "B3",
    libelle: "Protéger les données à caractère personnel",
    libelleEn: "Protect personal data",
  },
  {
    code: "B3.2",
    bloc: "B3",
    libelle: "Préserver l'identité numérique de l'organisation",
    libelleEn: "Preserve the organisation's digital identity",
  },
  {
    code: "B3.3",
    bloc: "B3",
    libelle: "Sécuriser les équipements et les usages des utilisateurs",
    libelleEn: "Secure users' equipment and practices",
  },
  {
    code: "B3.4",
    bloc: "B3",
    libelle:
      "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données de l'organisation face à des cyberattaques",
    libelleEn:
      "Guarantee the availability, integrity and confidentiality of the organisation's IT services and data against cyberattacks",
  },
  {
    code: "B3.5",
    bloc: "B3",
    libelle: "Cybersécuriser une solution applicative et son développement",
    libelleEn: "Secure a software solution and its development",
  },
] as const satisfies readonly { code: string; bloc: BlocId; libelle: string; libelleEn: string }[];

/** Libellé d'une compétence ou d'un bloc dans la langue de la page. */
export const libelle = (c: { libelle: string; libelleEn: string }, lang: Langue) =>
  lang === "en" ? c.libelleEn : c.libelle;
export const nomBloc = (b: (typeof blocs)[number], lang: Langue) => (lang === "en" ? b.nomEn : b.nom);
export const courtBloc = (b: (typeof blocs)[number], lang: Langue) => (lang === "en" ? b.courtEn : b.court);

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
  titreEn: "This portfolio",
  url: "/a-propos#ce-site",
  competences: ["B1.3", "B1.6", "B3.2"] as CodeCompetence[],
  detail: {
    "B1.3": "Site personnel publié et référencé (sitemap, Open Graph)",
    "B1.6": "Présentation de mon parcours, de ma veille et de mes réalisations",
    "B3.2":
      "Identité professionnelle maîtrisée : aucun traceur, e-mail protégé, ni téléphone ni e-mail dans le CV en ligne (contrôlé à chaque build)",
  } as Partial<Record<CodeCompetence, string>>,
  detailEn: {
    "B1.3": "Personal website published and indexed (sitemap, Open Graph)",
    "B1.6": "Presentation of my background, my tech watch and my projects",
    "B3.2":
      "Controlled professional identity: no trackers, protected e-mail address, neither phone number nor e-mail address in the online CV (checked on every build)",
  } as Partial<Record<CodeCompetence, string>>,
};
