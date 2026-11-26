import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const prefix = await mkdtemp(join(tmpdir(), 'thehoperitual-ui-consumer-'));
const data = JSON.parse(execFileSync('npm', [
  'pack', './dist/core', '--pack-destination', prefix, '--json',
], { encoding: 'utf8' }));
// npm 11 prints an array; newer npm keys the result by package name.
const release = Array.isArray(data) ? data[0] : data['@thehoperitual/ui'];

try {
  const files = new Set(release.files.map(({ path }) => path));
  for (const file of [
    'LICENSE', 'README.md', 'schematics/ng-add/index.cjs', 'schematics/collection.json',
    'bin/thehoperitual-theme.mjs', 'tokens/tokens.css', 'tokens/theme.css', 'tokens/themes/meadow.css', 'skills/thehoperitual-ui/SKILL.md',
  ]) assert(files.has(file), `Missing from the tarball: ${file}`);

  const manifest = JSON.parse(await readFile('dist/core/package.json', 'utf8'));
  assert.equal(release.version, manifest.version);
  assert.equal(manifest.exports['./primitives'], undefined);
  const rootBundle = await readFile(join('dist/core', manifest.exports['.'].default), 'utf8');
  assert(rootBundle.includes(`'${manifest.version}'`), 'The exported version must match the npm version');

  await cp(resolve('scripts/fixtures/consumer'), prefix, { recursive: true });
  const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
  const versionOf = (name) => lock.packages[`node_modules/${name}`].version;
  const framework = ['@angular/common', '@angular/compiler', '@angular/core', '@angular/forms',
    '@angular/platform-browser', '@angular/cdk', '@angular/aria', 'rxjs', 'tslib'];
  const tooling = ['@angular/build', '@angular/cli', '@angular/compiler-cli', 'typescript', 'sass'];
  await writeFile(join(prefix, 'package.json'), JSON.stringify({
    name: 'thehoperitual-ui-consumer-check',
    private: true,
    dependencies: {
      ...Object.fromEntries(framework.map((name) => [name, versionOf(name)])),
      [manifest.name]: `file:./${release.filename}`,
    },
    devDependencies: Object.fromEntries(tooling.map((name) => [name, versionOf(name)])),
  }, null, 2));

  const options = {
    cwd: prefix,
    stdio: 'inherit',
    env: { ...process.env, CI: 'true', NG_CLI_ANALYTICS: 'false', NG_BUILD_MAX_WORKERS: '2' },
  };
  execFileSync('npm', ['install', '--no-audit', '--no-fund'], options);

  const ng = (...args) => execFileSync(process.execPath, ['node_modules/@angular/cli/bin/ng.js', ...args], options);
  const install = () => ng('add', manifest.name, '--project', 'consumer', '--skip-confirmation', '--add-theme-toggle');
  install();
  const configuration = await readFile(join(prefix, 'angular.json'), 'utf8');
  install();
  assert.equal(await readFile(join(prefix, 'angular.json'), 'utf8'), configuration, 'ng add must be idempotent');
  const build = JSON.parse(configuration).projects.consumer.architect.build;
  const expectedStyles = [
    'node_modules/@thehoperitual/ui/tokens/tokens.css',
    'node_modules/@thehoperitual/ui/tokens/theme.css',
    'src/styles.scss',
  ];
  assert.deepEqual(build.options.styles, expectedStyles);
  assert.deepEqual(build.configurations.production.styles, expectedStyles);
  assert.match(await readFile(join(prefix, 'src/app/theme.service.ts'), 'utf8'), /afterNextRender/);

  async function builtStyles() {
    const browser = join(prefix, 'dist/browser');
    const stylesFile = (await readdir(browser)).find((file) => /^styles.*\.css$/.test(file));
    assert(stylesFile, 'Expected a global CSS bundle');
    return readFile(join(browser, stylesFile), 'utf8');
  }

  ng('build', 'consumer', '--configuration', 'production', '--progress=false');
  const defaultCss = await builtStyles();
  assert.match(defaultCss, /--kin-color-primary:\s*#58cc02/);
  assert.match(defaultCss, /--kin-btn-/);

  execFileSync('npm', ['exec', '--no', '--', 'thehoperitual-theme',
    '--primary', '#7c3aed', '--secondary', '#06b6d4', '--radius', '16', '--border', '3',
    '--out', 'src/theme.css'], options);
  const customTheme = await readFile(join(prefix, 'src/theme.css'), 'utf8');
  assert.match(customTheme, /prefers-color-scheme: dark/);
  assert.match(customTheme, /--kin-border-width:\s*3px/);
  build.configurations.production.styles[1] = 'src/theme.css';
  const workspace = JSON.parse(configuration);
  workspace.projects.consumer.architect.build = build;
  await writeFile(join(prefix, 'angular.json'), JSON.stringify(workspace, null, 2));
  ng('build', 'consumer', '--configuration', 'production', '--progress=false');
  const customCss = await builtStyles();
  assert.match(customCss, /--kin-color-primary:\s*#7c3aed/);
  assert.match(customCss, /--radius-base:\s*16px/);
  assert.match(customCss, /--kin-btn-/);
} finally {
  await rm(prefix, { recursive: true, force: true });
}
