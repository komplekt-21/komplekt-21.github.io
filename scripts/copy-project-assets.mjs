import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const rdtBkdSrc = join(root, "docs", "projects", "rdt-bkd");
const rdtBkdPublic = join(root, "public", "projects", "rdt-bkd");

mkdirSync(rdtBkdPublic, { recursive: true });

cpSync(join(rdtBkdSrc, "opisanie-po.pdf"), join(rdtBkdPublic, "opisanie-po.pdf"));
cpSync(join(rdtBkdSrc, "img", "9-vew-table.png"), join(rdtBkdPublic, "view-table.png"));

const fwdPublic = join(root, "public", "projects", "fwd");
mkdirSync(fwdPublic, { recursive: true });
cpSync(join(root, "docs", "projects", "fwd", "img", "fwd.jpg"), join(fwdPublic, "fwd.jpg"));

const rdtLinePublic = join(root, "public", "projects", "rdt-line");
mkdirSync(rdtLinePublic, { recursive: true });
cpSync(
  join(root, "docs", "projects", "rdtline", "image.png"),
  join(rdtLinePublic, "view.png"),
);
