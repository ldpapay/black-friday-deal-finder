// Friday Finder hand-in program (Node 22, standard library only).
//
// What it does: copies this repository's app/ and screenshots/ into the
// output directory the grader provides, then writes dossier.json there
// with buildDossier from the vendored make.fun library. The library file
// vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run must be deterministic: same input files, same output bytes.
// Nothing is fetched, installed or read from outside this repository.

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function handIn() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  const shotsDir = join(repoRoot, "screenshots");
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
  }
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  // Read the dossier back: a zero-byte hand-in must fail loudly here,
  // not silently pass the grader's byte-for-byte comparison later.
  if (readFileSync(join(outDir, "dossier.json"), "utf8").length === 0) {
    throw new Error("dossier.json came out empty");
  }
}

handIn();
