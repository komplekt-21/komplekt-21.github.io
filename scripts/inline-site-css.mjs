const SITE_CSS_LINK_RE =
  /<link[^>]+href="[^"]*\/assets\/site-[^"]+\.css"[^>]*>\s*/i;

function findMainSiteCss(bundle) {
  for (const [fileName, chunk] of Object.entries(bundle)) {
    if (chunk.type !== "asset" || !fileName.endsWith(".css")) continue;
    if (!/\/site-[^/]+\.css$/.test(fileName)) continue;
    if (fileName.includes("contact-map")) continue;
    return chunk.source;
  }
  return null;
}

/** @returns {import('vite').Plugin} */
export function inlineSiteCssPlugin() {
  return {
    name: "inline-site-css",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle || !SITE_CSS_LINK_RE.test(html)) return html;

        const source = findMainSiteCss(ctx.bundle);
        if (!source) return html;

        const css =
          typeof source === "string" ? source : Buffer.from(source).toString("utf8");

        return html.replace(SITE_CSS_LINK_RE, `<style>${css}</style>\n`);
      },
    },
  };
}
