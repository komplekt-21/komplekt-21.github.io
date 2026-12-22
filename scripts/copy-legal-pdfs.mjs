import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const legalDir = join(root, "docs", "legal");
const publicDir = join(root, "public");

const files = ["privacy-policy.pdf", "user-agreement.pdf"];

mkdirSync(publicDir, { recursive: true });

for (const name of files) {
  cpSync(join(legalDir, name), join(publicDir, name));
}
