// Guitar Flow — configuration Astro.
// Site statique : chaque page est générée en HTML au build (npm run build → dist/).
// React ne sert qu'aux parties interactives (îlots client:load).
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.guitarflow.fr",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    react(),
    // Seules les pages Astro entrent dans le sitemap : /cours/ (noindex) et les
    // pages légales vivent dans public/ et n'y figurent pas.
    sitemap({ filter: (page) => !page.includes("/cours/") }),
  ],
});
