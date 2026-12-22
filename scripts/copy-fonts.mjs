import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fontsDir = join(root, "fonts");
const packages = [
  {
    pkg: "@fontsource/golos-text",
    files: [
      "golos-text-cyrillic-400-normal.woff2",
      "golos-text-cyrillic-500-normal.woff2",
      "golos-text-cyrillic-600-normal.woff2",
      "golos-text-cyrillic-700-normal.woff2",
      "golos-text-cyrillic-800-normal.woff2",
      "golos-text-latin-400-normal.woff2",
      "golos-text-latin-500-normal.woff2",
      "golos-text-latin-600-normal.woff2",
      "golos-text-latin-700-normal.woff2",
      "golos-text-latin-800-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/sofia-sans-extra-condensed",
    files: [
      "sofia-sans-extra-condensed-cyrillic-400-normal.woff2",
      "sofia-sans-extra-condensed-cyrillic-500-normal.woff2",
      "sofia-sans-extra-condensed-cyrillic-600-normal.woff2",
      "sofia-sans-extra-condensed-cyrillic-700-normal.woff2",
      "sofia-sans-extra-condensed-cyrillic-800-normal.woff2",
      "sofia-sans-extra-condensed-latin-400-normal.woff2",
      "sofia-sans-extra-condensed-latin-500-normal.woff2",
      "sofia-sans-extra-condensed-latin-600-normal.woff2",
      "sofia-sans-extra-condensed-latin-700-normal.woff2",
      "sofia-sans-extra-condensed-latin-800-normal.woff2",
    ],
  },
  {
    pkg: "@fontsource/jetbrains-mono",
    files: [
      "jetbrains-mono-cyrillic-400-normal.woff2",
      "jetbrains-mono-cyrillic-500-normal.woff2",
      "jetbrains-mono-cyrillic-600-normal.woff2",
      "jetbrains-mono-cyrillic-700-normal.woff2",
      "jetbrains-mono-latin-400-normal.woff2",
      "jetbrains-mono-latin-500-normal.woff2",
      "jetbrains-mono-latin-600-normal.woff2",
      "jetbrains-mono-latin-700-normal.woff2",
    ],
  },
];

mkdirSync(fontsDir, { recursive: true });

for (const { pkg, files } of packages) {
  const sourceDir = join(root, "node_modules", pkg, "files");
  if (!existsSync(sourceDir)) {
    console.warn(`Skip ${pkg}: run npm install first`);
    continue;
  }

  const available = new Set(readdirSync(sourceDir));
  for (const file of files) {
    if (!available.has(file)) {
      console.warn(`Missing ${file} in ${pkg}`);
      continue;
    }
    cpSync(join(sourceDir, file), join(fontsDir, file));
  }
}

console.log("Fonts copied to fonts/");
