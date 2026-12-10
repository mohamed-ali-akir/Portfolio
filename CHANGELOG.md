# Journal des modifications

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/). Aucune version n'est encore publiée :
l'étiquette sera posée par le propriétaire après fusion.

## [Non publié]

### Ajouté

- Projet invoice-ai (traitement de factures par OCR et LLM local, avec règles métier, audit de sécurité et banc
  d'évaluation), désormais projet phare à la place de Warehouse Optimizer, qui reste dans la liste.
- Projet InfoTools · site vitrine (mission 3 de l'atelier professionnel InfoTools, en binôme).
- Version anglaise complète du site sous `/en/` : pages, fiches projets et stages, grille des compétences, profil. Bouton
  FR/EN dans l'en-tête, balises `hreflang`, `lang` et `og:locale` par langue, page 404 bilingue. Le build échoue si une
  traduction anglaise manque ou ne correspond plus au texte français. Les PDF (CV, tableau de synthèse) restent en français.
- Page « Comment ce site est construit » (schéma de la chaîne données Zod → pages → grille → PDF → contrôles), liée depuis le pied de page.
- Badges « Qualité » et « Déploiement » dans le README.
- Scores Lighthouse affichés dans le résumé du job de qualité, rapports complets publiés en artefact.
- Guide `docs/DEPLOIEMENT_DEMO.md` pour publier sa propre copie du site.
- Tests unitaires du script de résumé Lighthouse (`npm run test:scripts`).

### Modifié

- `npm run verifier` lance aussi `npm run test:scripts`, comme la CI.
- Page « Comment ce site est construit » : l'étape 5 distingue les contrôles de `qualite.yml` (à chaque push) de ceux de `deploy.yml` (avant publication) ; l'ancien texte annonçait à tort axe-core et Lighthouse avant publication.

- Actions du workflow de qualité épinglées par empreinte de commit.
