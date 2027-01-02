/**
 * Fails if a page listed in scripts/routes.txt is missing from the build, so a refactor can't drop one unnoticed.
 * Usage: npm run check:routes [build folder]
 * After adding or retiring a page on purpose, update routes.txt to match.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const outDir = process.argv[2] ?? 'dist';
const routes = readFileSync(new URL('./routes.txt', import.meta.url), 'utf8').split('\n').filter(Boolean);
const missing = routes.filter((route) => !existsSync(path.join(outDir, route)));

if (missing.length) {
  console.error(`${missing.length} of ${routes.length} pages are missing from ${outDir}:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
console.log(`All ${routes.length} pages are present in ${outDir}.`);
