// Utilitaires partagés par la liste et les pages d'articles du blog.
import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export const THEMES: Record<Post["data"]["theme"], { label: string; blurb: string }> = {
  composer: {
    label: "Composer & improviser",
    blurb: "Sortir des automatismes, finir ses idées, improviser autrement.",
  },
  caged: {
    label: "Le manche & le CAGED",
    blurb: "Cartographier le manche, relier accords, gammes et positions.",
  },
};

/** Articles publiés (hors brouillons), du plus récent au plus ancien. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

/** Temps de lecture à 200 mots/minute, arrondi à la minute supérieure. */
export function readingTime(markdown: string | undefined): number {
  const words = (markdown ?? "").replace(/[#>*_`\-[\]()!]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Libellé lisible d'une carte à partir du nom de son SVG
    ("TECHNIQUE_GHOST-NOTES" → "Technique · Ghost notes", "CAGED-NOTES_Am7" → "CAGED · Am7"). */
export function cardLabel(file: string): string {
  const [cat = "", name = ""] = file.split("_");
  if (cat.startsWith("CAGED")) return `CAGED · ${name}`;
  const nice = name.toLowerCase().replace(/-/g, " ").replace(/\bl /g, "l'").replace(/\bd /g, "d'");
  const catNice = cat.charAt(0) + cat.slice(1).toLowerCase();
  return `${catNice} · ${nice.charAt(0).toUpperCase()}${nice.slice(1)}`;
}

/** Articles liés : même thème d'abord, puis les plus récents. */
export function related(all: Post[], current: Post, n = 3): Post[] {
  const others = all.filter((p) => p.id !== current.id);
  const same = others.filter((p) => p.data.theme === current.data.theme);
  const rest = others.filter((p) => p.data.theme !== current.data.theme);
  return [...same, ...rest].slice(0, n);
}
