// Guitar Flow — configuration Astro.
// Site statique : chaque page est générée en HTML au build (npm run build → dist/).
// React ne sert qu'aux parties interactives (îlots client:load).
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { readdirSync, readFileSync } from "node:fs";

// lastmod du sitemap pour les articles : champ `updated` du frontmatter, sinon `date`.
// Lu directement dans les fichiers Markdown (la config ne peut pas appeler getCollection).
// Les autres pages n'ont pas de lastmod : mieux vaut aucune date qu'une date fausse.
const BLOG_DIR = new URL("./src/content/blog/", import.meta.url);
const articleLastmod = Object.fromEntries(
  readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const front = readFileSync(new URL(f, BLOG_DIR), "utf-8").split(/^---\s*$/m)[1] ?? "";
      const pick = (key) => front.match(new RegExp(`^${key}:\\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2})`, "m"))?.[1];
      return [`/blog/${f.replace(/\.md$/, "")}/`, pick("updated") ?? pick("date")];
    })
    .filter(([, d]) => d),
);

export default defineConfig({
  site: "https://www.guitarflow.fr",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    react(),
    // Seules les pages Astro entrent dans le sitemap : /cours/ (noindex) et les
    // pages légales vivent dans public/ et n'y figurent pas.
    sitemap({
      filter: (page) => !page.includes("/cours/"),
      serialize(item) {
        const day = articleLastmod[new URL(item.url).pathname];
        if (day) item.lastmod = new Date(`${day}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
});
