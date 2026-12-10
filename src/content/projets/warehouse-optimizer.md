---
titre: Warehouse Optimizer
ordre: 4
phare: false
type: Projet personnel
resume: Optimisation des trajets des préparateurs de commandes en entrepôt et prévision du nombre de préparateurs nécessaires chaque jour, sur un entrepôt simulé et des données publiques.
besoin: Préparateur de commandes en entrepôt pendant deux étés, j'ai voulu mesurer ce qu'un algorithme fait gagner par rapport au prélèvement dans l'ordre de la liste.
fonctionnalites:
  - "Simulation d'un entrepôt décrit en YAML (allées, rayonnages, zone d'expédition) et de commandes réalistes"
  - "Trajets calculés selon 3 méthodes : ordre de la commande, heuristique S-shape utilisée sur le terrain, problème du voyageur de commerce résolu par OR-Tools"
  - "Résultat sur 1 000 commandes simulées : −51,6 % de distance par rapport à l'ordre de la commande, −13,9 % par rapport au S-shape"
  - "Prévision de la demande à 14 jours avec LightGBM (erreur divisée par 2 par rapport au modèle naïf), convertie en nombre de préparateurs par jour"
  - "API REST documentée (FastAPI) et interface Vue 3 : plan de l'entrepôt en SVG, comparaison des trajets, tableau de bord"
stack: [Python 3.13, OR-Tools, LightGBM, FastAPI, Pydantic, Vue 3, TypeScript, Chart.js, Docker, Terraform (Azure)]
choixTechniques:
  - "OR-Tools vérifié contre l'optimum exact (Held-Karp) : optimum atteint sur 100 % des 564 commandes de 10 lignes ou moins"
  - "Validation de la prévision sur 12 périodes successives, sans jamais utiliser le futur (un test vérifie l'absence de fuite de données)"
  - "Application conteneurisée, infrastructure Azure décrite en Terraform avec authentification OIDC, sans secret stocké dans GitHub"
  - "Décisions et alternatives écartées documentées une par une"
qualite:
  - "Plus de 200 tests pytest (98,7 % de couverture, seuil imposé à 80 %) et 30 tests Vitest"
  - "mypy en mode strict, TypeScript strict, ruff et eslint"
  - "CI GitHub Actions à chaque pull request : tests, terraform validate et construction des images Docker"
  - "Limites écrites dans le README, dont le fait que le gain face à l'ordre de la commande est un majorant"
testsAutomatises: 236
depot: Warehouse-Optimizer
liens:
  code: https://github.com/mohamed-ali-akir/Warehouse-Optimizer
captures:
  - src: ../../assets/projets/warehouse-optimizer/app_trajets.png
    alt: "Vue Trajets : pour une commande, trajet dans l'ordre de la commande (980 m) comparé au trajet optimisé par OR-Tools (400 m) sur le plan de l'entrepôt"
  - src: ../../assets/projets/warehouse-optimizer/app_dashboard.png
    alt: "Tableau de bord : gains du routage, prévision de la demande sur 14 jours, préparateurs nécessaires par jour et comparaison des modèles"
  - src: ../../assets/projets/warehouse-optimizer/benchmark_by_size.png
    alt: "Graphique : distance par commande selon sa taille, pour les trois méthodes"
  - src: ../../assets/projets/warehouse-optimizer/forecast_backtest.png
    alt: "Graphique : validation temporelle des modèles de prévision"
competences:
  - code: B1.4
    preuve: "Projet mené par jalons, une pull request par phase, décisions et alternatives documentées"
  - code: B1.5
    preuve: "Application conteneurisée avec Docker, infrastructure Azure décrite en Terraform et validée en CI"
  - code: B2.1
    preuve: "Algorithmes de trajets et modèle de prévision exposés par une API FastAPI et une interface Vue 3"
en:
  type: Personal project
  resume: Optimisation of order pickers' routes in a warehouse and forecast of the number of pickers needed each day, on a simulated warehouse and public data.
  besoin: Having worked as an order picker in a warehouse for two summers, I wanted to measure how much an algorithm saves compared with picking in list order.
  fonctionnalites:
    - "Simulation of a warehouse described in YAML (aisles, shelving, shipping area) and of realistic orders"
    - "Routes computed with 3 methods: order sequence, the S-shape heuristic used on the floor, and the travelling salesman problem solved with OR-Tools"
    - "Result on 1,000 simulated orders: −51.6% distance compared with the order sequence, −13.9% compared with S-shape"
    - "14-day demand forecast with LightGBM (error halved compared with the naive model), converted into a number of pickers per day"
    - "Documented REST API (FastAPI) and Vue 3 interface: warehouse map in SVG, route comparison, dashboard"
  choixTechniques:
    - "OR-Tools checked against the exact optimum (Held-Karp): optimum reached on 100% of the 564 orders with 10 lines or fewer"
    - "Forecast validated over 12 successive periods, never using the future (a test checks there is no data leakage)"
    - "Containerised application, Azure infrastructure described in Terraform with OIDC authentication, no secret stored in GitHub"
    - "Decisions and rejected alternatives documented one by one"
  qualite:
    - "More than 200 pytest tests (98.7% coverage, threshold set at 80%) and 30 Vitest tests"
    - "mypy in strict mode, strict TypeScript, ruff and eslint"
    - "GitHub Actions CI on every pull request: tests, terraform validate and Docker image builds"
    - "Limitations written in the README, including the fact that the gain over the order sequence is an upper bound"
  captures:
    - "Routes view: for one order, the route in order sequence (980 m) compared with the route optimised by OR-Tools (400 m) on the warehouse map"
    - "Dashboard: routing gains, 14-day demand forecast, pickers needed per day and model comparison"
    - "Chart: distance per order by order size, for the three methods"
    - "Chart: time-based validation of the forecasting models"
  preuves:
    B1.4: "Project run in milestones, one pull request per phase, decisions and alternatives documented"
    B1.5: "Application containerised with Docker, Azure infrastructure described in Terraform and validated in CI"
    B2.1: "Routing algorithms and forecasting model exposed through a FastAPI API and a Vue 3 interface"
---
