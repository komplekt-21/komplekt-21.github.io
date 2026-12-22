import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import nunjucks from "nunjucks";
import { pageConfig } from "../templates/pages.mjs";

const root = resolve(import.meta.dirname, "..");
const templatesRoot = join(root, "templates");

function walkNjk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      walkNjk(path, files);
    } else if (name.endsWith(".njk")) {
      files.push(path);
    }
  }
  return files;
}

const env = nunjucks.configure(root, {
  autoescape: true,
  noCache: true,
});

/** @returns {import('vite').Plugin} */
export function nunjucksPlugin() {
  return {
    name: "nunjucks-html",
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const rel = relative(root, ctx.filename).replace(/\\/g, "/");
        const vars = {
          ...(pageConfig[rel] ?? {}),
          hideContactForm: true,
        };
        return env.renderString(html, vars);
      },
    },
    configureServer(server) {
      for (const file of walkNjk(templatesRoot)) {
        server.watcher.add(file);
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(templatesRoot) && file.endsWith(".njk")) {
        server.ws.send({ type: "full-reload", path: "*" });
        return [];
      }
    },
  };
}
