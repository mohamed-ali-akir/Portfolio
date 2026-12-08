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

// Traduction anglaise d'un projet : mêmes textes, même ordre. Les noms propres (titre, stack, liens) ne changent pas.
const projetEn = z.object({
  type: z.string(),
  resume: z.string(),
  besoin: z.string().optional(),
  fonctionnalites: z.array(z.string()).min(1),
  choixTechniques: z.array(z.string()).default([]),
  securite: z.array(z.string()).default([]),
  qualite: z.array(z.string()).default([]),
  captures: z.array(z.string().min(10)).default([]), // textes alternatifs, dans l'ordre des captures
  video: z.string().optional(), // texte alternatif de la vidéo
  preuves: z.partialRecord(z.enum(codesCompetences), z.string().min(5)),
});

/** Le build échoue si une traduction manque ou ne correspond plus au texte français. */
function verifierTraduction(
  fr: Record<string, unknown> & { competences: { code: string }[] },
  en: Record<string, unknown> & { preuves: Record<string, string | undefined> },
  champs: string[],
  ctx: z.RefinementCtx,
) {
  for (const champ of champs) {
    const a = fr[champ];
    const b = en[champ];
    const ok = Array.isArray(a) ? Array.isArray(b) && a.length === b.length : (a === undefined) === (b === undefined);
    if (!ok)
      ctx.addIssue({
        code: "custom",
        path: ["en", champ],
        message: `Traduction anglaise de « ${champ} » à mettre à jour`,
      });
  }
  const codes = fr.competences
    .map((c) => c.code)
    .sort()
    .join(" ");
  if (codes !== Object.keys(en.preuves).sort().join(" "))
    ctx.addIssue({ code: "custom", path: ["en", "preuves"], message: `Preuves anglaises attendues pour : ${codes}` });
}

const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z
      .object({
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
        en: projetEn,
      })
      .superRefine((p, ctx) =>
        verifierTraduction(
          { ...p, video: p.video?.alt },
          p.en,
          ["besoin", "fonctionnalites", "choixTechniques", "securite", "qualite", "captures", "video"],
          ctx,
        ),
      ),
});

const stages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/stages" }),
  schema: z
    .object({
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
      en: z.object({
        entreprise: z.string().optional(), // seulement si le nom contient du français, ex. « (service informatique) »
        poste: z.string(),
        periode: z.string(),
        missions: z.array(z.string()).default([]),
        lienPublic: z.string().optional(), // libellé du lien
        preuves: z.partialRecord(z.enum(codesCompetences), z.string().min(5)).default({}),
      }),
    })
    .superRefine((s, ctx) =>
      verifierTraduction({ ...s, lienPublic: s.lienPublic?.libelle }, s.en, ["missions", "lienPublic"], ctx),
    ),
});

export const collections = { projets, stages };
