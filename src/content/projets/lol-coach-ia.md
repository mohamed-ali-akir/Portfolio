---
titre: LoL Coach IA
ordre: 10
phare: false
type: Projet personnel
resume: Coach pour League of Legends qui repose sur des modèles entraînés à partir de vraies parties classées. Il diagnostique les points faibles du joueur, chiffre le coût de chaque mort et suit ses erreurs d'une partie à l'autre.
besoin: Savoir précisément quoi améliorer après une partie, avec des chiffres comparés aux joueurs du même rang et du même rôle, plutôt que des conseils génériques.
fonctionnalites:
  - "Diagnostic par rang et par rôle : 3 priorités au plus, retenues seulement si le retard est net et ne vient pas du hasard"
  - "Rapport d'après-partie : chaque mort classée (pris seul, gank, duel perdu…) et chiffrée en points de probabilité de victoire, à la minute près"
  - "Objectifs chiffrés (par exemple le farm par minute sur les 10 prochaines parties), vérifiés ensuite"
  - "Comparaison aux meilleurs joueurs (Master et plus) sur le même champion, minute par minute, et analyse propre au jungler"
  - "Suivi des erreurs d'une partie à l'autre, avec un statut pour chacune (récurrente, en progrès, corrigée)"
  - "API locale (FastAPI) utilisée par l'onglet Coach de LoL Companion, serveur MCP pour Claude, rapport facultatif rédigé par une IA"
stack: [Python, SQLAlchemy, Alembic, SQLite, MariaDB, scikit-learn, numpy, httpx, FastAPI, pytest, mypy]
choixTechniques:
  - "Collecte par l'API de Riot : environ 1 400 parties par heure avec une clé de développement, reprise sans perte après une interruption"
  - "Modèles évalués sur des parties plus récentes que celles d'entraînement ; le modèle de draft n'est enregistré que s'il fait mieux qu'une prédiction naïve"
  - "Un modèle de langage peut ajouter un court message, rejeté s'il contient un seul nombre absent des faits : les chiffres ne passent jamais par lui"
  - "Qualité mesurée sur 1 659 vraies parties classées : probabilité de victoire juste à 73,4 % contre 48,9 % pour la référence naïve"
securite:
  - "Clés de Riot et du modèle de langage dans .env, jamais dans Git ni dans les journaux"
  - "Aucun pseudo en base : les joueurs sont désignés par l'identifiant opaque de Riot"
  - "API locale protégée par jeton, vérifié avant de lire le corps de la requête (16 Ko au plus), contrôle de l'en-tête Host"
  - "Modèles enregistrés en JSON plutôt qu'en pickle, et toute donnée venue de l'extérieur validée avant usage"
qualite:
  - "321 tests pytest, sans accès au réseau (réponses de Riot, client LoL et IA simulés)"
  - "mypy en mode strict et ruff"
  - "CI sur Python 3.11 et 3.13, tests aussi sur MariaDB et avec les versions figées des dépendances"
  - "Limites écrites dans le README : ce qui a été vérifié sur de vraies données et ce qui ne l'a pas encore été"
testsAutomatises: 321
depot: lol-coach-ia
liens:
  code: https://github.com/mohamed-ali-akir/lol-coach-ia
competences:
  - code: B2.1
    preuve: "Application Python complète : collecte, modèles, rapports, interface en ligne de commande et API locale"
  - code: B2.2
    preuve: "Défauts révélés par 1 659 vraies parties corrigés et documentés, mesure de qualité refaite à chaque entraînement"
  - code: B2.3
    preuve: "Base SQLAlchemy avec migrations Alembic, sur SQLite et MariaDB"
  - code: B3.1
    preuve: "Aucun pseudo conservé, données des joueurs jamais versionnées"
  - code: B3.5
    preuve: "API protégée par jeton, validation de toutes les entrées, modèles en JSON plutôt qu'en pickle"
en:
  type: Personal project
  resume: League of Legends coach built on models trained on real ranked games. It diagnoses the player's weak points, puts a cost on each death and tracks their mistakes from one game to the next.
  besoin: Know precisely what to improve after a game, with figures compared with players of the same rank and role, rather than generic advice.
  fonctionnalites:
    - "Diagnosis by rank and role: 3 priorities at most, kept only if the gap is clear and not due to chance"
    - "Post-game report: each death classified (caught alone, gank, lost duel…) and costed in win-probability points, to the minute"
    - "Measurable goals (for example farm per minute over the next 10 games), checked afterwards"
    - "Comparison with the best players (Master and above) on the same champion, minute by minute, and analysis specific to junglers"
    - "Tracking of mistakes from one game to the next, with a status for each (recurring, improving, fixed)"
    - "Local API (FastAPI) used by the Coach tab of LoL Companion, MCP server for Claude, optional report written by an AI"
  choixTechniques:
    - "Collection through the Riot API: about 1,400 games per hour with a development key, lossless resumption after an interruption"
    - "Models evaluated on games more recent than the training ones; the draft model is only saved if it beats a naive prediction"
    - "A language model can add a short message, rejected if it contains a single number not found in the facts: figures never go through it"
    - "Quality measured on 1,659 real ranked games: win probability correct 73.4% of the time versus 48.9% for the naive baseline"
  securite:
    - "Riot and language model keys in .env, never in Git or in logs"
    - "No player names in the database: players are referred to by Riot's opaque identifier"
    - "Local API protected by a token, checked before reading the request body (16 KB at most), Host header check"
    - "Models saved as JSON rather than pickle, and all external data validated before use"
  qualite:
    - "321 pytest tests, without network access (Riot responses, LoL client and AI simulated)"
    - "mypy in strict mode and ruff"
    - "CI on Python 3.11 and 3.13, tests also on MariaDB and with pinned dependency versions"
    - "Limitations written in the README: what has been verified on real data and what has not yet been"
  preuves:
    B2.1: "Complete Python application: collection, models, reports, command-line interface and local API"
    B2.2: "Defects revealed by 1,659 real games fixed and documented, quality measured again at every training run"
    B2.3: "SQLAlchemy database with Alembic migrations, on SQLite and MariaDB"
    B3.1: "No player names kept, player data never versioned"
    B3.5: "Token-protected API, validation of all inputs, models as JSON rather than pickle"
---
