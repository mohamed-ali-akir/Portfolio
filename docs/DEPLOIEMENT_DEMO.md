# Publier sa propre copie du site

Le site officiel est publié par `.github/workflows/deploy.yml` sur GitHub Pages. Ce guide sert à publier une copie
(fork ou nouveau dépôt) sans rien changer au workflow. Aucun secret n'est nécessaire : le jeton `GITHUB_TOKEN`
fourni automatiquement par GitHub suffit.

## 1. Hébergeur

**GitHub Pages**, gratuit pour un dépôt public. Rien d'autre à créer qu'un compte GitHub.

## 2. Récupérer le code

Fork du dépôt depuis l'interface GitHub, ou nouveau dépôt public dans lequel on pousse le code.

## 3. Adapter l'adresse

Le site est servi sous un chemin (`/<nom-du-depot>/`). Dans `site.config.mjs` :

```js
export const SITE = "https://<utilisateur>.github.io";
export const BASE = "/<nom-du-depot>"; // "" si le dépôt s'appelle <utilisateur>.github.io
```

Corriger aussi `public/robots.txt` et `lighthouserc.json` (chemins `/Portfolio/…`), comme indiqué dans la section
« Déploiement » du README. Le fichier `src/data/profil.ts` et les contenus de `src/content/` sont à remplacer par les
vôtres.

## 4. Activer Pages

Dépôt → **Settings → Pages → Build and deployment → Source : GitHub Actions**.

## 5. Variables et secrets

Aucun. Le build lit l'API publique de GitHub et le flux RSS de la veille ; sans réseau ou en cas d'erreur, ces
informations sont omises et le build ne casse pas. Si votre fork atteint la limite de requêtes de l'API, le workflow
passe déjà `GITHUB_TOKEN` au build.

Les noms de dépôts et le flux RSS sont codés pour le propriétaire (`src/lib/github.ts`, `src/lib/veille.ts`) : à adapter
si les projets présentés changent.

## 6. Publier

```bash
git push origin main
```

ou **Actions → Déploiement → Run workflow**. Le déploiement ne part que si les types, le lint, le contrôle des PDF, les
liens et la CSP passent. L'adresse publiée apparaît dans l'environnement `github-pages` du dépôt.

## Vérifier en local avant de pousser

```bash
npm ci
npx playwright install chromium
npm run verifier
npm run preview   # http://localhost:4321/<nom-du-depot>/
```
