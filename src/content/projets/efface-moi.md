---
titre: Efface-moi
ordre: 5
phare: false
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
  - "442 tests Pest côté serveur et 146 tests Vitest côté interface, sans accès au réseau"
  - "Larastan niveau 6, Pint, ESLint, TypeScript strict"
  - "CI GitHub Actions sur SQLite et MySQL 8.4"
testsAutomatises: 588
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
    preuve: "Sanctum SPA avec CSRF, autorisation OAuth minimale, analyse statique et 588 tests"
en:
  type: Project carried out as part of the BTS SIO SLAM
  resume: Full-stack web application that helps a person get their personal data published online deleted, based on the GDPR.
  besoin: Exercise one's right to erasure without knowing the law, that is, find the right organisation, write the right letter and track the legal deadline.
  fonctionnalites:
    - "4-step wizard: page address, organisation (detected, searched or created), data concerned, editable letter"
    - "Erasure request (Art. 17) and objection (Art. 21), legal grounds suggested by fixed rules, without AI"
    - "Sending from Gmail (OAuth 2.0, gmail.send permission only) or manual sending followed by confirmation"
    - "Tracking of the one-month legal deadline (Art. 12.3), follow-up, CNIL complaint file as a PDF (Art. 77)"
    - "Timestamped history of each request, never modified, driven by a state machine"
    - "Version 2: “My data online” scanner, erasure check, rights of access, rectification and restriction"
  choixTechniques:
    - "Monorepo: Laravel REST API on one side, React application on the other"
    - "Each real service (Gmail, web search) has a “fake” double for tests and the demo"
    - "Laravel queue and scheduler for the automatic switch to “deadline exceeded”"
  securite:
    - "SSRF protection when reading pages: public IP addresses only, IP pinned against DNS rebinding, redirects checked one by one"
    - "Privacy by design: data export in JSON, cascading account deletion, automatic purge after 12 months"
    - "Sanctum authentication in SPA mode (cookies and CSRF)"
  qualite:
    - "442 Pest tests on the server side and 146 Vitest tests on the interface side, without network access"
    - "Larastan level 6, Pint, ESLint, strict TypeScript"
    - "GitHub Actions CI on SQLite and MySQL 8.4"
  video: "Demo: entering the address, organisation detected, letter generated, sending, deadline exceeded, follow-up and CNIL complaint file"
  preuves:
    B1.4: "Project managed with a specification in two versions (V1 then V2)"
    B1.5: "Documented production setup procedure and demo mode"
    B2.1: "Full-stack application: Laravel API and React TypeScript interface"
    B2.3: "Business state machine and timestamped history on MySQL"
    B3.1: "Application dedicated to the right to erasure, designed with privacy by design"
    B3.4: "SSRF protection and data confidentiality (purge, cascading deletion)"
    B3.5: "Sanctum SPA with CSRF, minimal OAuth permission, static analysis and 588 tests"
---
