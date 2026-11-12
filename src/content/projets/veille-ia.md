---
titre: Veille IA
ordre: 3
phare: true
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
  - "31 tests unittest lancés avant chaque veille : si un test échoue, rien n'est publié"
  - "4 workflows GitHub Actions"
testsAutomatises: 31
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
appris: "[À COMPLÉTER : 2 ou 3 phrases sur ce que ce projet t'a appris]"
---
