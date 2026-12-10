# Portfolio BTS SIO SLAM · Mohamed-Ali Akir

Site personnel publié sur **https://mohamed-ali-akir.github.io/Portfolio/** : projets, grille des compétences du référentiel BTS SIO
(option SLAM), stages, veille technologique, CV et contact. Version anglaise complète sous
**https://mohamed-ali-akir.github.io/Portfolio/en/**.

[![Qualité](https://github.com/mohamed-ali-akir/Portfolio/actions/workflows/qualite.yml/badge.svg)](https://github.com/mohamed-ali-akir/Portfolio/actions/workflows/qualite.yml)
[![Déploiement](https://github.com/mohamed-ali-akir/Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/mohamed-ali-akir/Portfolio/actions/workflows/deploy.yml)

Site statique construit avec **Astro**, **TypeScript** strict et **Tailwind CSS**, publié sur **GitHub Pages** par
**GitHub Actions**. Aucun cookie, aucun traceur.

[![Page d'accueil du portfolio : présentation, projets et accès aux sections du site](docs/captures/portfolio-accueil.png)](https://mohamed-ali-akir.github.io/Portfolio/)

## Démarrer

Prérequis : Node.js 22.23.4 ou plus récent.

```bash
npm install
npm run dev          # http://localhost:4321
```

| Commande               | Rôle                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run build`        | Construit le site dans `dist/`                                                                     |
| `npm run preview`      | Sert `dist/` en local (fonctionne **hors ligne** : plan B le jour de l'oral)                       |
| `npm run pdf`          | Génère le tableau de synthèse PDF (`public/documents/tableau-de-synthese.pdf`) après un build      |
| `npm run verifier`     | Tout vérifier : types, lint, build, PDF, coordonnées, tests des scripts, liens, CSP, accessibilité |
| `npm run test:pdf`     | Refuse tout PDF de `public/` qui contient un numéro de téléphone ou une adresse e-mail             |
| `npm run test:csp`     | Ouvre chaque page dans Chromium : la politique de sécurité du contenu ne doit rien bloquer         |
| `npm run test:a11y`    | axe-core (WCAG 2.2 AA) sur toutes les pages, thèmes clair et sombre, 1280 px et 360 px             |
| `npm run test:scripts` | Tests unitaires des scripts (résumé Lighthouse)                                                    |
| `npm run test:liens`   | Liens internes, ancres et fichiers (`npm run test:liens:externes` pour les liens externes)         |
| `npm run captures`     | Retélécharge les captures des projets depuis leurs dépôts GitHub                                   |
| `npm run og`           | Régénère l'image de partage `public/og.png`                                                        |

Les scripts qui ouvrent un navigateur utilisent Playwright : la première fois, lance `npx playwright install chromium`.

## Ajouter ou modifier du contenu

### Un projet

Crée `src/content/projets/<id>.md` en copiant un projet existant. Le build refuse un fichier incomplet ou un code de
compétence inexistant. Le projet apparaît automatiquement dans la liste, les filtres, la grille des compétences et le PDF.

- `competences` : un code (`B1.1` à `B3.5`, voir `src/data/competences.ts`) et **une phrase qui dit en quoi le projet le prouve**.
- `captures` : images dans `src/assets/projets/<id>/` (converties en WebP au build), avec un texte alternatif.
- `testsAutomatises` : nombre de tests vérifiable dans le dépôt (sert au compteur de l'accueil).
- `en` : la traduction anglaise des textes (même nombre d'éléments, une preuve par code de compétence, un texte
  alternatif par capture). Le build échoue si elle manque ou ne correspond plus au français.

### Un stage

Même principe dans `src/content/stages/<id>.md`. Après le stage chez Emelista : remplis `poste` et `missions`, déplace
les codes de `competencesPrevues` vers `competences` (avec une phrase de preuve), et passe `statut` à `termine`. Fais de
même dans le bloc `en` (`missions`, `preuves`).

### La version anglaise

Les pages de `src/pages/[...lang]/` sont générées deux fois : en français à la racine, en anglais sous `/en/`. Chaque page
garde ses textes dans un objet `{ fr, en }` ; la langue se déduit de l'adresse (`src/i18n/langue.ts`). Les textes du
profil et les libellés des compétences ont leur version anglaise dans `src/data/`. Le tableau de synthèse en PDF et le CV
en PDF restent en français.

### Le profil, la photo, le CV

- Textes du profil, frise, langues : `src/data/profil.ts` (version anglaise dans `profilEn` et `friseEn`).
- Photo : dépose `src/assets/photo.jpg` (carrée de préférence). Sans photo, les initiales s'affichent.
- CV : remplace `public/cv.pdf` par une **version sans téléphone ni e-mail** (le CV complet reste pour les
  candidatures directes). `npm run test:pdf` et le déploiement refusent un PDF qui contient des coordonnées.

## Pour plus tard

Rien n'est affiché sur le site tant que l'information n'existe pas. À ajouter quand ce sera prêt :

- [ ] Missions du stage chez Emelista, après le stage : champ `missions` de `src/content/stages/emelista.md`
- [ ] Certifications (PIX) : `src/data/profil.ts` et `src/pages/[...lang]/a-propos.astro`
- [ ] Photo de profil (`src/assets/photo.jpg`)

Compétence encore sans preuve : **B1.1** (patrimoine informatique), prévue pendant le stage chez Emelista.

## Déploiement

1. Le dépôt `Portfolio` est servi sous `/Portfolio/` : l'adresse et ce chemin sont réglés dans `site.config.mjs`
   (tous les liens internes passent par `lien()` de `src/lib/url.ts`). Pour publier à la racine
   (`https://mohamed-ali-akir.github.io/`), renommer le dépôt en `mohamed-ali-akir.github.io`, mettre `BASE = ""` et
   corriger `public/robots.txt` et `lighthouserc.json`.
2. **Settings → Pages → Source : GitHub Actions**.
3. Chaque push sur `main` lance `.github/workflows/deploy.yml`. Le site est aussi reconstruit chaque lundi pour
   rafraîchir les derniers articles de la veille. Rien n'est publié si les types, le lint, le contrôle des PDF, les
   liens ou la CSP échouent.

`.github/workflows/qualite.yml` vérifie chaque push : types, lint, format, build, PDF, coordonnées, liens, CSP,
accessibilité et Lighthouse (seuil 95 sur les 4 scores). Les scores de chaque page sont affichés dans le résumé du job
et les rapports Lighthouse complets sont publiés en artefact (`rapports-lighthouse`, conservé 30 jours).

La chaîne de fabrication est expliquée, schéma à l'appui, sur la page « Comment ce site est construit » du site.
Pour héberger sa propre copie : [docs/DEPLOIEMENT_DEMO.md](docs/DEPLOIEMENT_DEMO.md).

## Sécurité

| Mesure                                 | Où                                                                                 |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| Politique de sécurité du contenu (CSP) | `astro.config.mjs` : tout est interdit par défaut, scripts et styles par empreinte |
| Aucune coordonnée dans les PDF publiés | `scripts/verifier-pdf.mjs`, lancé avant chaque déploiement                         |
| E-mail absent du HTML                  | `src/components/EmailProtege.astro` (reconstruit en JavaScript)                    |
| Moindre privilège dans GitHub Actions  | `deploy.yml` : le job de build lit seulement le dépôt, seul le job `deploy` publie |
| Dépendances suivies                    | Dependabot (`.github/dependabot.yml`), `npm audit` sans alerte                     |

## Structure

```
src/
  content/projets/   un fichier Markdown par projet
  content/stages/    un fichier Markdown par stage
  content.config.ts  schémas (validation au build)
  data/              profil et compétences du référentiel
  i18n/              langue de la page, liens vers /en/, dates
  lib/               grille des preuves, projets et stages traduits, API GitHub, flux RSS de la veille
  components/        cartes, badges, grille, galerie, e-mail protégé, thème
  pages/[...lang]/   une page par route, générée en français et en anglais
  pages/             404 (bilingue) et page d'impression du PDF
scripts/             captures, PDF, image de partage, vérifications (liens, PDF, CSP, accessibilité)
```

## Choix techniques

| Choix                               | Pourquoi                                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| Astro en site statique              | Pages HTML générées au build, presque sans JavaScript : rapide, hébergement gratuit      |
| Collections de contenu + zod        | Ajouter un projet sans toucher au code, avec une erreur claire si un champ manque        |
| Une seule source pour les preuves   | La grille et le PDF sont calculés depuis les fichiers des projets : jamais de décalage   |
| Filtres en TypeScript pur           | Quelques lignes, filtres dans l'URL ; sans JavaScript, tous les projets restent visibles |
| E-mail reconstruit en JavaScript    | L'adresse n'apparaît jamais en clair dans le HTML (robots collecteurs)                   |
| Flux RSS et API GitHub lus au build | Données à jour sans serveur ; si le réseau manque, le build réussit quand même           |
