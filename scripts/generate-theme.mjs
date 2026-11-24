#!/usr/bin/env node
/**
 * Kinetic UI theme CLI — generates accessible light + dark tokens as a CSS file.
 *
 *   node scripts/generate-theme.mjs --primary "#58cc02" --secondary "#1cb0f6" --out theme.css
 *   node scripts/generate-theme.mjs --presets            # rebuilds projects/core/tokens/themes/*.css
 *
 * Options: --primary --secondary [--tertiary --success --danger --warning --info]
 *          [--radius 12] [--depth 4] [--border 2] [--scope ":root"] [--no-system] [--audit]
 */
import { build } from 'esbuild';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** The generator is TypeScript with extensionless imports, so bundle it before importing. */
async function loadGenerator() {
  const dir = mkdtempSync(join(tmpdir(), 'kin-theme-'));
  const outfile = join(dir, 'theme.mjs');
  await build({
    entryPoints: [join(root, 'projects/core/theme/public-api.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });
  return import(pathToFileURL(outfile).href);
}

const PRESETS = {
  meadow: { primary: '#58cc02', secondary: '#1cb0f6', scope: ':root' },
  'indigo-cyan': { primary: '#6366f1', secondary: '#06b6d4' },
  'rose-violet': { primary: '#e11d48', secondary: '#7c3aed' },
  'teal-amber': { primary: '#00796b', secondary: '#ffc107' },
};

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) args[key] = true;
    else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const { generateTheme, themeToCss, auditTheme } = await loadGenerator();

if (args.presets) {
  const outDir = join(root, 'projects/core/tokens/themes');
  mkdirSync(outDir, { recursive: true });
  for (const [name, preset] of Object.entries(PRESETS)) {
    const scope = preset.scope ?? `html[data-color-theme="${name}"]`;
    const theme = generateTheme({ ...preset, scope });
    const failing = auditTheme(theme).filter((c) => !c.pass);
    if (failing.length) throw new Error(`Preset "${name}" fails contrast: ${failing[0].label}`);
    writeFileSync(join(outDir, `${name}.css`), themeToCss(theme));
    console.log(`✓ ${name}.css`);
  }
  process.exit(0);
}

if (typeof args.primary !== 'string' || typeof args.secondary !== 'string') {
  console.error('Usage: generate-theme --primary "#58cc02" --secondary "#1cb0f6" [--out theme.css]');
  process.exit(1);
}

const num = (v) => (typeof v === 'string' ? Number(v) : undefined);
const theme = generateTheme({
  primary: args.primary,
  secondary: args.secondary,
  tertiary: args.tertiary,
  success: args.success,
  danger: args.danger,
  warning: args.warning,
  info: args.info,
  radius: num(args.radius),
  depth: num(args.depth),
  borderWidth: num(args.border),
  scope: typeof args.scope === 'string' ? args.scope : undefined,
  followSystem: !args['no-system'],
});

if (args.audit) {
  const checks = auditTheme(theme);
  for (const c of checks) {
    console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.mode.padEnd(5)} ${c.ratio.toFixed(2).padStart(5)}:1  ${c.label}`);
  }
}

const css = themeToCss(theme);
if (typeof args.out === 'string') {
  writeFileSync(resolve(args.out), css);
  console.log(`✓ wrote ${args.out}`);
} else {
  process.stdout.write(css);
}
