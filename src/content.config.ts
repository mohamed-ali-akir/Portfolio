// Schémas des collections de contenu. Ajouter un projet = créer src/content/projets/<id>.md.
// Le build échoue si un champ obligatoire manque ou si un code de compétence est faux.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { codesCompetences } from "./data/competences";

const preuve = z.object({
  code: z.enum(codesCompetences),
  // Une phrase qui dit EN QUOI ce projet prouve la compétence (affichée dans la grille et le PDF).
  preuve: z.string().min(5),
});

const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      ordre: z.number().int(),
      phare: z.boolean().default(false),
      type: z.string(),
      resume: z.string(),
      besoin: z.string().optional(),
      fonctionnalites: z.array(z.string()).min(1),
      stack: z.array(z.string()).min(1),
      choixTechniques: z.array(z.string()).default([]),
      securite: z.array(z.string()).default([]),
      qualite: z.array(z.string()).default([]),
      // Nombre de tests automatisés vérifiable dans le dépôt (sert au compteur de l'accueil).
      testsAutomatises: z.number().int().nonnegative().optional(),
      depot: z.string().optional(), // nom du dépôt GitHub public, pour l'API au build
      liens: z
        .object({
          demo: z.url().optional(),
          site: z.url().optional(),
          fluxRss: z.url().optional(),
          telechargement: z.url().optional(),
          code: z.url().optional(),
        })
        .default({}),
      captures: z.array(z.object({ src: image(), alt: z.string().min(10) })).default([]),
      video: z.object({ mp4: z.string(), webm: z.string(), apercu: image(), alt: z.string() }).optional(),
      competences: z.array(preuve).min(1),
      appris: z.string().optional(), // « Ce que j'ai appris » : section masquée si absent
    }),
});

const stages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/stages" }),
  schema: z.object({
    entreprise: z.string(),
    poste: z.string(),
    periode: z.string(),
    ordre: z.number().int(),
    statut: z.enum(["termine", "a-venir"]),
    missions: z.array(z.string()).default([]),
    technos: z.array(z.string()).default([]),
    lienPublic: z.object({ url: z.url(), libelle: z.string() }).optional(),
    competences: z.array(preuve).default([]),
    competencesPrevues: z.array(z.enum(codesCompetences)).default([]),
  }),
});

export const collections = { projets, stages };
