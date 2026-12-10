import type { Langue } from "../i18n/langue";

// Données personnelles affichées sur le site. Source : CV et réponses de l'étudiant.
// Règle : rien d'inventé. Ce qui n'est pas encore connu n'est pas affiché.

export const profil = {
  nom: "Mohamed-Ali Akir",
  initiales: "MA",
  titre: "Développeur full stack orienté IA et sécurité · BTS SIO option SLAM",
  // Intitulé du poste recherché, affiché en tête de la page CV (même formule que le CV en PDF).
  objectif: "Alternance développeur orienté IA et sécurité · Cycle ingénieur ou BUT 3 Info",
  accroche:
    "Développeur full stack orienté IA et sécurité : classifieur NLP et audit OWASP menés sur une application réelle, avec tests et intégration continue systématiques.",
  recherche:
    "Je recherche une alternance en développement logiciel, IA ou sécurité applicative à partir de septembre 2027 (cycle ingénieur ou BUT 3 Informatique, rythme selon l'école), en Bourgogne ou à Lyon.",
  ville: "Chalon-sur-Saône",
  // L'adresse est découpée pour ne jamais apparaître en clair dans le HTML (voir EmailProtege.astro).
  // Le CV en ligne (public/cv.pdf) ne contient ni téléphone ni e-mail : `npm run test:pdf` le vérifie.
  email: { utilisateur: "aliakir679", domaine: "gmail.com" },
  github: "https://github.com/mohamed-ali-akir",
  linkedin: "https://www.linkedin.com/in/mohamed-ali-akir",
  cvPdf: "/cv.pdf",
  langues: [
    { langue: "Anglais", niveau: "C1", detail: "documentation technique sans difficulté" },
    { langue: "Espagnol", niveau: "B1", detail: "" },
  ],
  formation: [
    { diplome: "BTS SIO option SLAM", etablissement: "Lycée Mathias, Chalon-sur-Saône", periode: "2025 – 2027" },
    { diplome: "Baccalauréat général", etablissement: "Lycée Saint-Charles", periode: "2025" },
  ],
  experiencesHorsInformatique: [
    {
      poste: "Préparateur de commandes (intérim)",
      entreprise: "Amazon, Sevrey",
      periode: "Juil. – août 2025 · juil. – août 2026",
      detail:
        "Réembauché pour une 2e saison ; respect strict des procédures qualité et des objectifs de productivité sur un volume élevé de commandes.",
    },
  ],
  competencesTechniques: {
    Langages: ["Python", "PHP", "JavaScript / TypeScript", "SQL (MySQL / MariaDB)", "Kotlin"],
    "IA et données": ["scikit-learn", "NLP (TF-IDF)", "spaCy", "pandas", "Validation croisée"],
    Sécurité: ["OWASP Top 10", "CVSS 3.1", "Semgrep", "OWASP ZAP", "Gitleaks", "OAuth 2.0", "RGPD"],
    "Frameworks et API": ["Laravel", "FastAPI", "React", "Vue.js", "Jetpack Compose", "API REST"],
    "Qualité et DevOps": ["Docker", "GitHub Actions (CI/CD)", "Pest", "pytest", "PHPStan", "Git"],
  },
} as const;

/** Frise du parcours, de la plus ancienne étape à la plus récente. */
export const frise = [
  { periode: "2025", titre: "Baccalauréat général", lieu: "Lycée Saint-Charles", type: "formation" },
  { periode: "Été 2025", titre: "Préparateur de commandes", lieu: "Amazon", type: "emploi" },
  { periode: "2025 – 2027", titre: "BTS SIO option SLAM", lieu: "Lycée Mathias, Chalon-sur-Saône", type: "formation" },
  { periode: "Mai – juin 2026", titre: "Stage développeur web et mobile", lieu: "Nex Informatique", type: "stage" },
  { periode: "Été 2026", titre: "Préparateur de commandes (2e saison)", lieu: "Amazon", type: "emploi" },
  { periode: "Janv. – févr. 2027", titre: "Stage au service informatique", lieu: "Emelista", type: "stage" },
] as const;

/** Les mêmes textes en anglais (traduction, rien d'ajouté). Les champs non textuels restent dans `profil`. */
const profilEn = {
  titre: "Full-stack developer focused on AI and security · BTS SIO, software development option (SLAM)",
  objectif:
    "Work-study position as a developer focused on AI and security · Engineering degree or BUT 3 in Computer Science",
  accroche:
    "Full-stack developer focused on AI and security: an NLP classifier and an OWASP audit carried out on a real application, with tests and continuous integration as standard practice.",
  recherche:
    "I am looking for a work-study position (alternance) in software development, AI or application security from September 2027 (engineering degree or BUT 3 in Computer Science, schedule set by the school), in Burgundy or Lyon.",
  langues: [
    { langue: "English", niveau: "C1", detail: "technical documentation without difficulty" },
    { langue: "Spanish", niveau: "B1", detail: "" },
  ],
  formation: [
    {
      diplome: "BTS SIO, software development option (SLAM)",
      etablissement: "Lycée Mathias, Chalon-sur-Saône",
      periode: "2025 – 2027",
    },
    { diplome: "French baccalauréat (general)", etablissement: "Lycée Saint-Charles", periode: "2025" },
  ],
  experiencesHorsInformatique: [
    {
      poste: "Order picker (temporary work)",
      entreprise: "Amazon, Sevrey",
      periode: "Jul. – Aug. 2025 · Jul. – Aug. 2026",
      detail:
        "Rehired for a second season; strict compliance with quality procedures and productivity targets on a high volume of orders.",
    },
  ],
  competencesTechniques: {
    Languages: ["Python", "PHP", "JavaScript / TypeScript", "SQL (MySQL / MariaDB)", "Kotlin"],
    "AI and data": ["scikit-learn", "NLP (TF-IDF)", "spaCy", "pandas", "Cross-validation"],
    Security: ["OWASP Top 10", "CVSS 3.1", "Semgrep", "OWASP ZAP", "Gitleaks", "OAuth 2.0", "GDPR"],
    "Frameworks and APIs": ["Laravel", "FastAPI", "React", "Vue.js", "Jetpack Compose", "REST API"],
    "Quality and DevOps": ["Docker", "GitHub Actions (CI/CD)", "Pest", "pytest", "PHPStan", "Git"],
  },
};

const friseEn = [
  { periode: "2025", titre: "French baccalauréat (general)", lieu: "Lycée Saint-Charles", type: "formation" },
  { periode: "Summer 2025", titre: "Order picker", lieu: "Amazon", type: "emploi" },
  {
    periode: "2025 – 2027",
    titre: "BTS SIO, software development option (SLAM)",
    lieu: "Lycée Mathias, Chalon-sur-Saône",
    type: "formation",
  },
  { periode: "May – June 2026", titre: "Web and mobile developer internship", lieu: "Nex Informatique", type: "stage" },
  { periode: "Summer 2026", titre: "Order picker (second season)", lieu: "Amazon", type: "emploi" },
  { periode: "Jan. – Feb. 2027", titre: "Internship in the IT department", lieu: "Emelista", type: "stage" },
] as const;

type Texte = "titre" | "objectif" | "accroche" | "recherche";
type Liste = "langues" | "formation" | "experiencesHorsInformatique" | "competencesTechniques";
export type Profil = Omit<typeof profil, Texte | Liste> &
  Record<Texte, string> & {
    langues: readonly { langue: string; niveau: string; detail: string }[];
    formation: readonly { diplome: string; etablissement: string; periode: string }[];
    experiencesHorsInformatique: readonly { poste: string; entreprise: string; periode: string; detail: string }[];
    competencesTechniques: Record<string, readonly string[]>;
  };

/** Profil complet dans la langue de la page. */
export const profilL = (lang: Langue): Profil => (lang === "en" ? { ...profil, ...profilEn } : profil);

export const friseL = (
  lang: Langue,
): readonly { periode: string; titre: string; lieu: string; type: (typeof frise)[number]["type"] }[] =>
  lang === "en" ? friseEn : frise;
