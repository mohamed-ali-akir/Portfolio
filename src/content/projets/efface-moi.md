---
titre: Efface-moi
ordre: 2
phare: true
type: Projet réalisé dans le cadre du BTS SIO SLAM
resume: Application web full stack qui aide une personne à faire supprimer ses données personnelles publiées en ligne, en s'appuyant sur le RGPD.
besoin: Exercer son droit à l'effacement sans connaître le droit, c'est-à-dire trouver le bon organisme, écrire la bonne lettre et suivre le délai légal.
fonctionnalites:
  - "Assistant en 4 étapes : adresse de la page, organisme (détecté, recherché ou créé), données concernées, lettre modifiable"
  - "Demande d'effacement (art. 17) et d'opposition (art. 21), fondements juridiques suggérés par des règles fixes, sans IA"
  - "Envoi depuis Gmail (OAuth 2.0, autorisation gmail.send uniquement) ou envoi manuel puis confirmation"
  - "Suivi du délai légal d'un mois (art. 12.3), relance, dossier de plainte CNIL en PDF (art. 77)"
  - "Historique horodaté de chaque demande, jamais modifié, piloté par une machine à états"
  - "Version 2 : scanner « Mes données en ligne », vérification de l'effacement, droits d'accès, de rectification et de limitation"
stack: [Laravel 13, React 19, TypeScript, Vite, TanStack Query, zod, Tailwind CSS, MySQL, Sanctum, Socialite]
choixTechniques:
  - "Monorepo : API REST Laravel d'un côté, application React de l'autre"
  - "Chaque service réel (Gmail, recherche web) a un double « fake » pour les tests et la démo"
  - "File d'attente et planificateur Laravel pour le passage automatique en « délai dépassé »"
securite:
  - "Protection SSRF lors de la lecture des pages : adresses IP publiques uniquement, IP figée contre le DNS rebinding, redirections vérifiées une à une"
  - "Privacy by design : export des données en JSON, suppression du compte en cascade, purge automatique après 12 mois"
  - "Authentification Sanctum en mode SPA (cookies et CSRF)"
qualite:
  - "279 tests Pest côté serveur et 41 tests Vitest côté interface, sans accès au réseau"
  - "Larastan niveau 6, Pint, ESLint, TypeScript strict"
  - "CI GitHub Actions sur SQLite et MySQL 8.4"
testsAutomatises: 320
depot: efface-moi
liens:
  code: https://github.com/mohamed-ali-akir/efface-moi
video:
  mp4: /videos/efface-moi-demo.mp4
  webm: /videos/efface-moi-demo.webm
  apercu: ../../assets/projets/efface-moi/apercu.png
  alt: "Démonstration : saisie de l'adresse, organisme détecté, lettre générée, envoi, délai dépassé, relance et dossier de plainte CNIL"
competences:
  - code: B1.4
    preuve: "Projet suivi avec un cahier des charges en deux versions (V1 puis V2)"
  - code: B1.5
    preuve: "Procédure de mise en production et mode démo documentés"
  - code: B2.1
    preuve: "Application full stack : API Laravel et interface React TypeScript"
  - code: B2.3
    preuve: "Machine à états métier et historique horodaté sur MySQL"
  - code: B3.1
    preuve: "Application dédiée au droit à l'effacement, conçue en privacy by design"
  - code: B3.4
    preuve: "Protection SSRF et confidentialité des données (purge, suppression en cascade)"
  - code: B3.5
    preuve: "Sanctum SPA avec CSRF, autorisation OAuth minimale, analyse statique et 320 tests"
appris: "[À COMPLÉTER : 2 ou 3 phrases sur ce que ce projet t'a appris]"
---
