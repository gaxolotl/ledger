import { copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The repo keeps one README and one licence; the tarball needs them at its root. */
const app = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(app, "..");
for (const file of ["README.md", "LICENSE"]) {
  const from = join(repo, file);
  if (existsSync(from)) copyFileSync(from, join(app, file));
}
