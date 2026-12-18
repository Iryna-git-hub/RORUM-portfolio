/**
 * READ-ONLY. Lists the bilingual "English … / Ukrainian …" Studio help texts under
 * sanity/, grouped by folder, so they can be made English-only one folder at a time
 * (T-13). Reads files only: no Sanity connection, no .env, no writes.
 *
 * A line counts as bilingual when it contains " / " followed by Cyrillic text.
 * Other lines with Cyrillic (continuations of a long Ukrainian sentence, or real
 * Ukrainian content) are only counted, because they need a human look.
 *
 * Usage: npx tsx scripts/list-bilingual-help-text.ts [--all]
 *   --all  also list the other Cyrillic lines and the lines in test files
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const ROOT = "sanity";
const CYRILLIC = /\p{Script=Cyrillic}/u;
const BILINGUAL = /\s\/\s+\p{Script=Cyrillic}/u;
const TEST_FILE = /\.test\.tsx?$/;

type Hit = { file: string; line: number; text: string };

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full.replaceAll("\\", "/")] : [];
  });
}

const bilingual: Hit[] = [];
const other: Hit[] = [];
const inTests: Hit[] = [];

for (const file of sourceFiles(ROOT)) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((raw, index) => {
      if (!CYRILLIC.test(raw)) return;
      const hit = { file, line: index + 1, text: raw.trim() };
      if (TEST_FILE.test(file)) inTests.push(hit);
      else if (BILINGUAL.test(raw)) bilingual.push(hit);
      else other.push(hit);
    });
}

function shorten(text: string, max = 110): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function printGrouped(title: string, hits: Hit[]): void {
  console.log(`\n=== ${title} (${hits.length})`);
  const byFolder = new Map<string, Hit[]>();
  for (const hit of hits) {
    const folder = path.posix.dirname(hit.file);
    byFolder.set(folder, [...(byFolder.get(folder) ?? []), hit]);
  }
  for (const [folder, folderHits] of [...byFolder].sort(([a], [b]) => a.localeCompare(b))) {
    console.log(`\n--- ${folder} (${folderHits.length})`);
    for (const hit of folderHits) {
      console.log(`${path.posix.basename(hit.file)}:${hit.line}  ${shorten(hit.text)}`);
    }
  }
}

printGrouped("Bilingual help text lines", bilingual);
if (process.argv.includes("--all")) {
  printGrouped("Other Cyrillic lines (review by hand)", other);
  printGrouped("Cyrillic lines in test files", inTests);
}

console.log("\n=== Summary");
console.log(`Bilingual help text lines: ${bilingual.length}`);
console.log(`Other Cyrillic lines:      ${other.length}${process.argv.includes("--all") ? "" : " (list with --all)"}`);
console.log(`Lines in test files:       ${inTests.length}${process.argv.includes("--all") ? "" : " (list with --all)"}`);
