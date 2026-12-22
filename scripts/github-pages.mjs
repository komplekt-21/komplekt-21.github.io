import { writeFileSync } from "node:fs";
import { join } from "node:path";

export function githubPagesBase() {
  if (process.env.GITHUB_PAGES_BASE) {
    const raw = process.env.GITHUB_PAGES_BASE.trim();
    if (!raw || raw === "/") return "/";
    return raw.endsWith("/") ? raw : `${raw}/`;
  }

  return "/";
}

function prefixRootUrls(html, base) {
  if (!base || base === "/") return html;

  const prefix = base.endsWith("/") ? base.slice(0, -1) : base;
  const repoPath = prefix.slice(1);

  return html.replace(/\b(href|src)=("|')\/(?!\/)/g, (match, attr, quote, offset, source) => {
    const rest = source.slice(offset + match.length);
    if (
      rest === repoPath ||
      rest.startsWith(`${repoPath}/`) ||
      rest.startsWith(`${repoPath}#`) ||
      rest.startsWith(`${repoPath}?`) ||
      rest.startsWith(`${repoPath}"`) ||
      rest.startsWith(`${repoPath}'`)
    ) {
      return match;
    }
    return `${attr}=${quote}${prefix}/`;
  });
}

/** @returns {import('vite').Plugin} */
export function githubPagesPlugin() {
  let base = "/";
  let outDir = "githubpages";

  return {
    name: "github-pages",
    configResolved(config) {
      base = config.base || "/";
      outDir = config.build.outDir;
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return prefixRootUrls(html, base);
      },
    },
    closeBundle() {
      writeFileSync(join(outDir, ".nojekyll"), "");
    },
  };
}
