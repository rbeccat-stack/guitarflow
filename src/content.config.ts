// Collection « blog » : un article = un fichier Markdown dans src/content/blog/.
// Le nom du fichier donne l'URL : approprier-un-lick.md → /blog/approprier-un-lick/
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    /** Titre affiché (H1). */
    title: z.string(),
    /** Titre de l'onglet et de Google si différent du H1 (≤ 60 caractères conseillés). */
    seoTitle: z.string().optional(),
    /** Meta description, ≤ 155 caractères. Sert aussi d'extrait dans la liste. */
    description: z.string().max(170),
    /** Chapeau affiché sous le titre. */
    lede: z.string().optional(),
    /** Thème = futur pilier du cocon : composer (créativité, compo) ou caged (manche). */
    theme: z.enum(["composer", "caged"]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Carte du deck liée à l'article : nom du fichier SVG sans extension (ex. "TECHNIQUE_BEND"). */
    card: z.string().optional(),
    /** Image de partage (chemin public, ex. "/assets/illustrations/article-lick.jpg"). */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Titre et texte de l'encadré d'inscription, si l'article a une offre à lui (ex. le PDF CAGED). */
    leadTitle: z.string().optional(),
    leadText: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
