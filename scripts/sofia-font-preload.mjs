const ONEST_PRELOAD_STEMS = [
  "onest-cyrillic-500-normal",
  "onest-latin-500-normal",
  "onest-cyrillic-600-normal",
  "onest-latin-600-normal",
];

function withBase(base, path) {
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return `${prefix}${path.replace(/^\//, "")}`;
}

function preloadHrefForStem(stem, ctx, base) {
  if (ctx.bundle) {
    for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
      if (chunk.type !== "asset" || !fileName.endsWith(".woff2")) continue;
      if (fileName.includes(stem)) {
        return withBase(base, fileName);
      }
    }
    return null;
  }

  return withBase(base, `fonts/${stem}.woff2`);
}

function onestFontPreloadTags(ctx, base) {
  const hrefs = [];
  const seen = new Set();

  for (const stem of ONEST_PRELOAD_STEMS) {
    const href = preloadHrefForStem(stem, ctx, base);
    if (!href || seen.has(href)) continue;
    seen.add(href);
    hrefs.push(href);
  }

  return hrefs
    .map(
      (href) =>
        `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />`,
    )
    .join("\n  ");
}

/** @returns {import('vite').Plugin} */
export function sofiaFontPreloadPlugin() {
  let base = "/";
  return {
    name: "onest-font-preload",
    configResolved(config) {
      base = config.base || "/";
    },
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const tags = onestFontPreloadTags(ctx, base);
        if (!tags) return html;
        return html.replace("</head>", `  ${tags}\n</head>`);
      },
    },
  };
}