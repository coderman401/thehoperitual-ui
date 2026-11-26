// Prints the CHANGELOG.md section for one version: node scripts/release-notes.mjs 1.0.0
import { readFileSync } from 'node:fs';

const version = process.argv[2];
const changelog = readFileSync(new URL('../projects/core/CHANGELOG.md', import.meta.url), 'utf8');
const section = changelog.split(/^## /m).slice(1)
  .find((part) => part.split('\n', 1)[0].trim() === version);
const notes = section?.slice(section.indexOf('\n') + 1).trim();

if (!notes) {
  console.error(`projects/core/CHANGELOG.md has no notes under "## ${version}"`);
  process.exit(1);
}
console.log(notes);
