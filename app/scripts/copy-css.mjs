import { readFile, writeFile, mkdir } from "node:fs/promises";
import { transform } from "esbuild";

/** Ships the one stylesheet, minified, next to the bundle. */
await mkdir("dist-lib", { recursive: true });
const css = await readFile("src/styles/ledger.css", "utf8");
const { code } = await transform(css, { loader: "css", minify: true });
await writeFile("dist-lib/ledger-ui.css", code);
