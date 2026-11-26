#!/usr/bin/env node
/**
 * Hope Ritual UI theme CLI — generates accessible light + dark tokens as a CSS file.
 *
 *   node scripts/generate-theme.mjs --primary "#58cc02" --secondary "#1cb0f6" --out theme.css
 *   node scripts/generate-theme.mjs --presets            # rebuilds projects/core/tokens/themes/*.css
 *
 * Options: --primary --secondary [--tertiary --success --danger --warning --info]
 *          [--radius 12] [--depth 4] [--border 2] [--scope ":root"] [--no-system] [--audit]
 */
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runThemeCli } from '../projects/core/bin/theme-cli.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** The generator is TypeScript with extensionless imports, so bundle it before importing. */
async function loadGenerator() {
  const result = await build({
    entryPoints: [join(root, 'projects/core/theme/public-api.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const bundle = result.outputFiles[0].contents;
  return import(`data:text/javascript;base64,${Buffer.from(bundle).toString('base64')}`);
}

const PRESETS = {
  meadow: { primary: '#58cc02', secondary: '#1cb0f6', scope: ':root' },
  'indigo-cyan': { primary: '#6366f1', secondary: '#06b6d4' },
  'rose-violet': { primary: '#e11d48', secondary: '#7c3aed' },
  'teal-amber': { primary: '#00796b', secondary: '#ffc107' },
};

const args = process.argv.slice(2);
const generator = await loadGenerator();

if (args.includes('--presets')) {
  const { generateTheme, themeToCss, auditTheme } = generator;
  const outDir = join(root, 'projects/core/tokens/themes');
  mkdirSync(outDir, { recursive: true });
  for (const [name, preset] of Object.entries(PRESETS)) {
    const scope = preset.scope ?? `html[data-color-theme="${name}"]`;
    const theme = generateTheme({ ...preset, scope });
    const failing = auditTheme(theme).filter((c) => !c.pass);
    if (failing.length) throw new Error(`Preset "${name}" fails contrast: ${failing[0].label}`);
    writeFileSync(join(outDir, `${name}.css`), themeToCss(theme));
    console.log(`✓ ${name}.css`);
    // The default preset also ships as tokens/theme.css, which `ng add` installs.
    if (name === 'meadow') writeFileSync(join(outDir, '..', 'theme.css'), themeToCss(theme));
  }
} else {
  process.exitCode = runThemeCli(args, generator);
}
