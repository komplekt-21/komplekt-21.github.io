import { resolve } from "node:path";
import { defineConfig } from "vite";
import { nunjucksPlugin } from "./scripts/nunjucks-plugin.mjs";
import { inlineSiteCssPlugin } from "./scripts/inline-site-css.mjs";
import { sofiaFontPreloadPlugin } from "./scripts/sofia-font-preload.mjs";
import { githubPagesBase, githubPagesPlugin } from "./scripts/github-pages.mjs";

export default defineConfig({
  base: githubPagesBase(),
  plugins: [
    nunjucksPlugin(),
    sofiaFontPreloadPlugin(),
    inlineSiteCssPlugin(),
    githubPagesPlugin(),
  ],
  build: {
    outDir: "githubpages",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve("index.html"),
        it: resolve("it.html"),
        rdtBkd: resolve("projects/rdt-bkd.html"),
        rdtLine: resolve("projects/rdt-line.html"),
        defektovka: resolve("projects/defektovka.html"),
        fwd: resolve("projects/fwd.html"),
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
