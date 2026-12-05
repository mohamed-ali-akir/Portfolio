# Journal des modifications

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/). Aucune version n'est encore publiée :
l'étiquette sera posée par le propriétaire après fusion.

## [Non publié]

### Ajouté

- Page « Comment ce site est construit » (schéma de la chaîne données Zod → pages → grille → PDF → contrôles), liée depuis le pied de page.
- Badges « Qualité » et « Déploiement » dans le README.
- Scores Lighthouse affichés dans le résumé du job de qualité, rapports complets publiés en artefact.
- Guide `docs/DEPLOIEMENT_DEMO.md` pour publier sa propre copie du site.
- Tests unitaires du script de résumé Lighthouse (`npm run test:scripts`).

### Modifié

- `npm run verifier` lance aussi `npm run test:scripts`, comme la CI.
- Page « Comment ce site est construit » : l'étape 5 distingue les contrôles de `qualite.yml` (à chaque push) de ceux de `deploy.yml` (avant publication) ; l'ancien texte annonçait à tort axe-core et Lighthouse avant publication.

- Actions du workflow de qualité épinglées par empreinte de commit.
