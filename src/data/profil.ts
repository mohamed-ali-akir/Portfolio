// Données personnelles affichées sur le site. Source : CV et réponses de l'étudiant.
// Règle : rien d'inventé. Ce qui manque est écrit « [À COMPLÉTER : ...] ».

export const profil = {
  nom: "Mohamed-Ali Akir",
  initiales: "MA",
  titre: "Étudiant développeur full stack · BTS SIO option SLAM",
  accroche:
    "Étudiant développeur full stack, plus à l'aise en PHP / Laravel, attentif à la fiabilité. Je construis des applications complètes, testées et utilisées pour de vrai : web, bureau et mobile.",
  recherche:
    "Stage de 2e année trouvé (du 4 janvier au 12 février 2027). Je recherche ensuite une alternance en développement.",
  ville: "Chalon-sur-Saône",
  // L'adresse est découpée pour ne jamais apparaître en clair dans le HTML (voir EmailProtege.astro).
  email: { utilisateur: "aliakir679", domaine: "gmail.com" },
  github: "https://github.com/mohamed-ali-akir",
  linkedin: "https://www.linkedin.com/in/mohamed-ali-akir",
  cvPdf: "/cv.pdf",
  projetProfessionnel:
    "[À COMPLÉTER : ton projet après le BTS (alternance, licence, école d'ingénieur…) en 2 ou 3 phrases]",
  langues: [
    { langue: "Anglais", niveau: "C1", detail: "documentation technique sans difficulté" },
    { langue: "Espagnol", niveau: "B1", detail: "" },
  ],
  certifications: [{ nom: "PIX", detail: "[À COMPLÉTER : score et date]" }],
  formation: [
    { diplome: "BTS SIO option SLAM", etablissement: "Lycée Mathias, Chalon-sur-Saône", periode: "2025 – 2027" },
    { diplome: "Baccalauréat général", etablissement: "Lycée Saint-Charles", periode: "2025" },
  ],
  experiencesHorsInformatique: [
    {
      poste: "Préparateur de commandes",
      entreprise: "Amazon",
      periode: "Étés 2025 et 2026",
      detail:
        "Réembauché pour une 2e saison ; respect strict des procédures qualité et des objectifs de productivité sur un volume élevé de commandes.",
    },
  ],
  competencesTechniques: {
    Langages: ["PHP", "JavaScript / TypeScript", "SQL (MySQL / MariaDB)", "Kotlin", "C#", "Python"],
    "Frameworks et CMS": [
      "Laravel (Eloquent, Blade, Livewire)",
      "React (TanStack Query)",
      "Vue.js",
      "Tailwind CSS",
      "Jetpack Compose",
      "WPF / .NET",
      "Electron",
      "WordPress",
    ],
    "Web et API": ["API REST / JSON", "OAuth 2.0", "Sanctum"],
    Outils: ["Git / GitHub", "GitHub Actions (CI/CD)", "Pest", "Vitest", "xUnit", "PHPStan", "Android Studio"],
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
