---
titre: StagePilot
ordre: 1
phare: true
type: Projet personnel réalisé en BTS SIO SLAM
resume: Application web qui automatise la recherche de stage d'un étudiant, de la recherche d'entreprises jusqu'au suivi des réponses.
besoin: Envoyer des dizaines de candidatures personnalisées et honnêtes sans y passer ses soirées, puis suivre les réponses sans rien oublier.
fonctionnalites:
  - "Recherche des entreprises du secteur dans un rayon donné (API publique recherche-entreprises.api.gouv.fr, filtrée par codes NAF), de leur site et de leur e-mail"
  - "Accroche personnalisée par entreprise, accompagnée d'un extrait copié du site que l'application retrouve elle-même, et de règles d'honnêteté"
  - "Validation humaine de chaque accroche, puis envoi depuis Gmail : 20 par jour au maximum, 1 à 3 minutes d'écart, jamais le week-end, une seule relance à 7 jours"
  - "Lecture des réponses en IMAP (lecture seule), tri des réponses automatiques et des adresses invalides, brouillon de réponse préparé dans Gmail"
  - "Suivi des candidatures en colonnes par glisser-déposer et statistiques en SVG (module Vue 3)"
  - "Classifieur NLP des réponses de recruteurs (TF-IDF et régression logistique) : macro-F1 de 0,61 contre 0,27 pour les règles existantes, en validation croisée groupée sur 87 réponses réelles anonymisées"
  - "API REST versionnée /api/v1 (Sanctum) : pagination, droits par Policy, limite de 60 requêtes par minute"
stack:
  [Laravel 13, Python, FastAPI, Docker, Livewire 4, Flux UI, Vue 3, Tailwind CSS, MariaDB, SQLite, Sanctum, Fortify]
choixTechniques:
  - "Patron Strategy : le moteur des accroches (modèle sans IA, Groq, Ollama, Claude, Mistral) se choisit dans .env sans toucher au code"
  - "Classifieur servi par un microservice FastAPI dockerisé, appelé par une file d'attente Laravel : prédiction en moins de 0,3 ms"
  - "File d'attente et planificateur Laravel : les envois sont espacés sans bloquer la page et tout se déclenche à heure fixe"
  - "MariaDB en production, SQLite en local : les mêmes tests passent sur les deux en CI, avec une migration des données sans perte"
securite:
  - "Audit OWASP Top 10 : 12 vulnérabilités notées en CVSS 3.1, 9 corrigées et couvertes par 68 tests"
  - "Pipeline DevSecOps : Semgrep, OWASP ZAP, Gitleaks et audit des dépendances"
  - "Réponses des recruteurs anonymisées avant l'entraînement du classifieur (RGPD vérifié), faille ReDoS corrigée"
  - "Chaque étudiant ne voit et ne modifie que ses propres candidatures (testé)"
  - "Mot de passe d'application Gmail stocké chiffré (cast encrypted), jamais affiché"
  - "Compte démo protégé par 4 verrous indépendants contre tout envoi, remis à zéro chaque nuit"
  - "Protection CSRF, mots de passe hachés, double authentification et clés d'accès (Fortify)"
qualite:
  - "491 tests Pest, dont 68 de sécurité (Gmail, IA et DNS simulés)"
  - "PHPStan et Pint"
  - "CI GitHub Actions sur SQLite et MariaDB, déploiement automatique chez alwaysdata"
testsAutomatises: 491
depot: stagepilot
liens:
  demo: https://akir.alwaysdata.net
  code: https://github.com/mohamed-ali-akir/stagepilot
captures:
  - src: ../../assets/projets/stagepilot/tableau-de-bord.png
    alt: "Tableau de bord de StagePilot : compteurs des candidatures à valider, prêtes, en attente et des réponses, avec le journal des actions de l'application"
  - src: ../../assets/projets/stagepilot/a-valider.png
    alt: "Écran « À valider » : accroches personnalisées à relire, corriger ou écarter avant l'envoi"
  - src: ../../assets/projets/stagepilot/candidatures.png
    alt: "Liste des candidatures envoyées avec leur statut"
  - src: ../../assets/projets/stagepilot/suivi-vue.png
    alt: "Suivi des réponses en colonnes, déplaçables par glisser-déposer (module Vue 3)"
  - src: ../../assets/projets/stagepilot/statistiques-vue.png
    alt: "Statistiques des candidatures dessinées en SVG (module Vue 3)"
  - src: ../../assets/projets/stagepilot/accueil.png
    alt: "Page d'accueil publique de StagePilot avec le bouton « Essayer la démo »"
competences:
  - code: B1.3
    preuve: "Application publiée en ligne avec une démo publique sans inscription"
  - code: B1.4
    preuve: "Projet mené de l'analyse du besoin au déploiement, avec choix techniques documentés"
  - code: B1.5
    preuve: "Mise en production chez alwaysdata avec déploiement automatique"
  - code: B2.1
    preuve: "Application Laravel complète : Livewire, module Vue 3, API REST"
  - code: B2.2
    preuve: "Évolutions successives couvertes par plus de 400 tests et une CI"
  - code: B2.3
    preuve: "Modèle relationnel avec contraintes d'unicité, migrations, MariaDB et SQLite"
  - code: B3.1
    preuve: "Cloisonnement des données par utilisateur, mot de passe Gmail chiffré, réponses anonymisées avant l'IA"
  - code: B3.4
    preuve: "Audit OWASP Top 10 noté en CVSS 3.1 et pipeline DevSecOps (Semgrep, OWASP ZAP, Gitleaks)"
  - code: B3.5
    preuve: "CSRF, double authentification, Policies, limite de requêtes sur l'API, 9 vulnérabilités corrigées et testées"
en:
  type: Personal project carried out during the BTS SIO SLAM
  resume: Web application that automates a student's internship search, from finding companies to tracking replies.
  besoin: Send dozens of personalised, honest applications without spending every evening on it, then track the replies without missing any.
  fonctionnalites:
    - "Search for companies in the sector within a given radius (public API recherche-entreprises.api.gouv.fr, filtered by NAF codes), along with their website and e-mail address"
    - "Personalised opening line for each company, together with an excerpt copied from the website that the application finds on its own, and honesty rules"
    - "Human approval of each opening line, then sending from Gmail: 20 per day at most, 1 to 3 minutes apart, never at weekends, a single follow-up after 7 days"
    - "Reading replies over IMAP (read-only), sorting out automatic replies and invalid addresses, draft reply prepared in Gmail"
    - "Application tracking in drag-and-drop columns and statistics drawn in SVG (Vue 3 module)"
    - "NLP classifier for recruiters' replies (TF-IDF and logistic regression): macro-F1 of 0.61 versus 0.27 for the existing rules, with grouped cross-validation on 87 real anonymised replies"
    - "Versioned REST API /api/v1 (Sanctum): pagination, permissions through Policies, limit of 60 requests per minute"
  choixTechniques:
    - "Strategy pattern: the engine for opening lines (model without AI, Groq, Ollama, Claude, Mistral) is chosen in .env without touching the code"
    - "Classifier served by a dockerised FastAPI microservice, called from a Laravel queue: prediction in under 0.3 ms"
    - "Laravel queue and scheduler: sending is spread out without blocking the page and everything runs at fixed times"
    - "MariaDB in production, SQLite locally: the same tests pass on both in CI, with a lossless data migration"
  securite:
    - "OWASP Top 10 audit: 12 vulnerabilities rated with CVSS 3.1, 9 fixed and covered by 68 tests"
    - "DevSecOps pipeline: Semgrep, OWASP ZAP, Gitleaks and dependency audit"
    - "Recruiters' replies anonymised before training the classifier (GDPR checked), ReDoS vulnerability fixed"
    - "Each student can only see and edit their own applications (tested)"
    - "Gmail app password stored encrypted (encrypted cast), never displayed"
    - "Demo account protected against any sending by 4 independent locks, reset every night"
    - "CSRF protection, hashed passwords, two-factor authentication and passkeys (Fortify)"
  qualite:
    - "491 Pest tests, including 68 security tests (Gmail, AI and DNS simulated)"
    - "PHPStan and Pint"
    - "GitHub Actions CI on SQLite and MariaDB, automatic deployment to alwaysdata"
  captures:
    - "StagePilot dashboard: counters of applications to approve, ready, pending and of replies, with the log of the application's actions"
    - "“To approve” screen: personalised opening lines to review, correct or discard before sending"
    - "List of sent applications with their status"
    - "Reply tracking in columns, movable by drag and drop (Vue 3 module)"
    - "Application statistics drawn in SVG (Vue 3 module)"
    - "StagePilot public home page with the “Try the demo” button"
  preuves:
    B1.3: "Application published online with a public demo, no sign-up needed"
    B1.4: "Project carried out from needs analysis to deployment, with documented technical choices"
    B1.5: "Put into production at alwaysdata with automatic deployment"
    B2.1: "Complete Laravel application: Livewire, Vue 3 module, REST API"
    B2.2: "Successive changes covered by more than 400 tests and CI"
    B2.3: "Relational model with uniqueness constraints, migrations, MariaDB and SQLite"
    B3.1: "Data isolated per user, Gmail password encrypted, replies anonymised before the AI"
    B3.4: "OWASP Top 10 audit rated with CVSS 3.1 and DevSecOps pipeline (Semgrep, OWASP ZAP, Gitleaks)"
    B3.5: "CSRF, two-factor authentication, Policies, API rate limiting, 9 vulnerabilities fixed and tested"
---
