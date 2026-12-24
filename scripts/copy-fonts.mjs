import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fontsDir = join(root, "fonts");
const packages = [
  {
    pkg: "@fontsource/onest",
    files: [
      "onest-cyrillic-400-normal.woff2",
      "onest-latin-400-normal.woff2",
      "onest-cyrillic-500-normal.woff2",
      "onest-latin-500-normal.woff2",
      "onest-cyrillic-600-normal.woff2",
      "onest-latin-600-normal.woff2",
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