// Builds the production app and publishes it to docs/ for GitHub Pages.
//
// The Angular application builder writes the site into a browser/ subfolder,
// but GitHub Pages serves docs/ directly, so index.html must sit at the top
// of docs/. This script builds into dist/docs-build, replaces the contents of
// docs/ with the flattened output, and keeps docs/CNAME (the custom domain).
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const buildDir = join('dist', 'docs-build');
const docsDir = 'docs';
const keep = new Set(['CNAME']);

rmSync(buildDir, { recursive: true, force: true });
execSync(`npx ng build --configuration production --base-href / --output-path ${buildDir}`, {
  stdio: 'inherit',
});

for (const name of readdirSync(docsDir)) {
  if (!keep.has(name)) rmSync(join(docsDir, name), { recursive: true, force: true });
}

cpSync(join(buildDir, 'browser'), docsDir, { recursive: true });
for (const name of ['3rdpartylicenses.txt', 'prerendered-routes.json']) {
  const file = join(buildDir, name);
  if (existsSync(file)) cpSync(file, join(docsDir, name));
}

console.log(`\nPublished ${buildDir}/browser to ${docsDir}/ (kept ${[...keep].join(', ')}).`);
