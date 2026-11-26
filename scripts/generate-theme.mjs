#!/usr/bin/env node
/** Rebuilds the preset stylesheets in projects/core/tokens/themes/. */
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** The generator is TypeScript with extensionless imports, so bundle it before importing. */
async function loadGenerator() {
  const result = await build({
    entryPoints: [join(root, 'projects/core/theme/index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const bundle = result.outputFiles[0].contents;
  return import(`data:text/javascript;base64,${Buffer.from(bundle).toString('base64')}`);
}

const { THEME_PRESETS, generateTheme, themeToCss, auditTheme } = await loadGenerator();
const outDir = join(root, 'projects/core/tokens/themes');
mkdirSync(outDir, { recursive: true });

for (const { value: name, primary, secondary } of THEME_PRESETS) {
  const theme = generateTheme({ primary, secondary });
  const failing = auditTheme(theme).filter((c) => !c.pass);
  if (failing.length) throw new Error(`Preset "${name}" fails contrast: ${failing[0].label}`);
  writeFileSync(join(outDir, `${name}.css`), themeToCss(theme));
  console.log(`✓ ${name}.css`);
}
