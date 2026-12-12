---
titre: Veille IA
ordre: 9
phare: false
type: Veille technologique automatisée
resume: Outil qui collecte chaque jour l'actualité de l'intelligence artificielle pour les développeurs, la fait résumer et noter par une IA, puis la publie sur un site.
besoin: Suivre l'actualité de l'IA sans lire des dizaines de sites à la main, en gardant des sources vérifiables.
fonctionnalites:
  - "Collecte de 16 flux RSS deux fois par jour, tri par mots-clés (expressions régulières)"
  - "Résumé en français et note de 1 à 5 justifiée par Google Gemini, avec validation des réponses de l'IA"
  - "Site statique avec recherche instantanée, filtres par tag, note et période, et flux RSS de sortie"
  - "Synthèse hebdomadaire « L'essentiel de la semaine » en 5 points sourcés, avec contrôle anti-hallucination"
  - "Alertes Discord pour les articles notés 4 et 5, favoris par réaction"
stack: [Python, SQLite, Google Gemini, GitHub Actions, GitHub Pages, Discord]
choixTechniques:
  - "Pipeline en étapes (collecte, tri, stockage, publication) : chaque script a un seul rôle"
  - "Flux RSS plutôt que scraping : format stable et autorisé par les sites"
  - "Workflow léger toutes les 5 minutes pour les favoris plutôt qu'un bot connecté en permanence sur un serveur payant"
securite:
  - "Requêtes SQL paramétrées contre l'injection SQL"
  - "Texte inséré avec textContent, jamais innerHTML, contre les failles XSS"
  - "Aucune clé dans le code : secrets GitHub ; bot Discord limité à 2 droits (moindre privilège)"
qualite:
  - "134 tests unittest lancés avant chaque veille : si un test échoue, rien n'est publié"
  - "4 workflows GitHub Actions"
testsAutomatises: 144
depot: veille-ia
liens:
  site: https://mohamed-ali-akir.github.io/veille-ia/
  fluxRss: https://mohamed-ali-akir.github.io/veille-ia/flux.xml
  code: https://github.com/mohamed-ali-akir/veille-ia
competences:
  - code: B1.3
    preuve: "Site de veille public et flux RSS que n'importe qui peut suivre"
  - code: B1.5
    preuve: "Service automatisé deux fois par jour par GitHub Actions et publié sur GitHub Pages"
  - code: B1.6
    preuve: "Veille technologique suivie dans le temps avec une méthode documentée"
  - code: B2.1
    preuve: "Chaîne complète en Python : collecte, tri par IA, site avec recherche"
  - code: B2.3
    preuve: "Base SQLite avec contrainte d'unicité et migration de schéma"
  - code: B3.4
    preuve: "Requêtes paramétrées, protection XSS, secrets hors du code"
en:
  type: Automated technology watch
  resume: Tool that collects artificial intelligence news for developers every day, has it summarised and scored by an AI, then publishes it on a website.
  besoin: Keep up with AI news without reading dozens of sites by hand, while keeping verifiable sources.
  fonctionnalites:
    - "Collection of 16 RSS feeds twice a day, keyword filtering (regular expressions)"
    - "Summary in French and a justified score from 1 to 5 by Google Gemini, with validation of the AI's answers"
    - "Static site with instant search, filters by tag, score and period, and an output RSS feed"
    - "Weekly digest “L'essentiel de la semaine” in 5 sourced points, with an anti-hallucination check"
    - "Discord alerts for articles scored 4 and 5, favourites by reaction"
  choixTechniques:
    - "Pipeline in stages (collection, sorting, storage, publishing): each script has a single role"
    - "RSS feeds rather than scraping: a stable format that sites allow"
    - "Lightweight workflow every 5 minutes for favourites rather than a bot permanently connected on a paid server"
  securite:
    - "Parameterised SQL queries against SQL injection"
    - "Text inserted with textContent, never innerHTML, against XSS"
    - "No key in the code: GitHub secrets; Discord bot limited to 2 permissions (least privilege)"
  qualite:
    - "134 unittest tests run before each watch run: if a test fails, nothing is published"
    - "4 GitHub Actions workflows"
  preuves:
    B1.3: "Public tech watch site and RSS feed that anyone can follow"
    B1.5: "Service automated twice a day by GitHub Actions and published on GitHub Pages"
    B1.6: "Technology watch maintained over time with a documented method"
    B2.1: "Complete Python pipeline: collection, AI sorting, site with search"
    B2.3: "SQLite database with uniqueness constraint and schema migration"
    B3.4: "Parameterised queries, XSS protection, secrets kept out of the code"
---
