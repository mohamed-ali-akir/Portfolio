---
titre: Géométrie, apprendre en jouant
ordre: 4
phare: false
type: Application de bureau
resume: Application WPF qui apprend aux élèves de CM1 et CM2 à calculer aires et périmètres, avec correction, formules et progression.
fonctionnalites:
  - "Exercices sur 5 formes dessinées à l'échelle, avec correction et formule (périmètre de l'ellipse par l'approximation de Ramanujan)"
  - "Triangles toujours réalistes : une hauteur impossible saisie à la main est refusée"
  - "Validation stricte des saisies : champs vides, lettres, nombres négatifs, « NaN », exposants"
  - "Score, XP, niveaux, séries, 12 badges et mode Aventure en 5 mondes"
  - "Sauvegarde locale en JSON à écriture atomique, sans perte"
stack: [C#, .NET 10, WPF, xUnit]
choixTechniques:
  - "Toutes les règles du jeu sont dans une bibliothèque Core séparée de l'interface, et testées"
qualite:
  - "Tests xUnit du Core, qui tournent aussi sous Linux et macOS"
  - "CI GitHub Actions qui traite les avertissements comme des erreurs"
  - "Dossier technique dans le dépôt"
depot: app-geometry-kids
liens:
  code: https://github.com/mohamed-ali-akir/app-geometry-kids
competences:
  - code: B2.1
    preuve: "Application de bureau WPF avec un cœur métier séparé de l'interface"
  - code: B2.2
    preuve: "Règles métier couvertes par des tests xUnit et une CI stricte"
appris: "[À COMPLÉTER : 2 ou 3 phrases sur ce que ce projet t'a appris]"
---
