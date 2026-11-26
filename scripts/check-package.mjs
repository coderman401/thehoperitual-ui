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
    'tokens/tokens.css', 'skills/thehoperitual-ui/SKILL.md',
    'tokens/themes/meadow.css', 'tokens/themes/indigo-cyan.css',
    'tokens/themes/rose-violet.css', 'tokens/themes/teal-amber.css',
  ]) assert(files.has(file), `Missing from the tarball: ${file}`);
  assert(!files.has('tokens/theme.css'), 'Presets must ship under tokens/themes/');

  const manifest = JSON.parse(await readFile('dist/core/package.json', 'utf8'));
  assert.equal(release.version, manifest.version);
  assert.equal(manifest.exports['./tokens/theme.css'], undefined);
  assert.equal(manifest.exports['./primitives'], undefined);
  assert.equal(manifest.exports['./theme'], undefined, 'The theme generator is internal');
  assert.equal(manifest.bin, undefined);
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
    'src/styles.scss',
  ];
  assert.deepEqual(build.options.styles, expectedStyles);
  assert.deepEqual(build.configurations.production.styles, expectedStyles);
  assert.match(await readFile(join(prefix, 'src/app/theme.service.ts'), 'utf8'), /afterNextRender/);

  const workspace = JSON.parse(configuration);
  const configPath = join(prefix, 'angular.json');

  async function selectProductionTheme(path) {
    build.configurations.production.styles = [expectedStyles[0], path, expectedStyles[1]];
    workspace.projects.consumer.architect.build = build;
    const updated = JSON.stringify(workspace, null, 2);
    await writeFile(configPath, updated);
    install();
    assert.equal(await readFile(configPath, 'utf8'), updated, `ng add must preserve ${path}`);
  }

  async function builtStyles() {
    const browser = join(prefix, 'dist/browser');
    const stylesFile = (await readdir(browser)).find((file) => /^styles.*\.css$/.test(file));
    assert(stylesFile, 'Expected a global CSS bundle');
    return readFile(join(browser, stylesFile), 'utf8');
  }

  await selectProductionTheme('node_modules/@thehoperitual/ui/tokens/themes/meadow.css');
  ng('build', 'consumer', '--configuration', 'production', '--progress=false');
  const defaultCss = await builtStyles();
  assert.match(defaultCss, /--kin-color-primary:\s*#58cc02/);
  assert.match(defaultCss, /--kin-btn-/);

  // Stands in for a theme.css downloaded from the Theme Builder: same header, different values.
  const preset = await readFile(join(prefix, 'node_modules/@thehoperitual/ui/tokens/themes/meadow.css'), 'utf8');
  await writeFile(join(prefix, 'src/theme.css'), preset
    .replaceAll('#58cc02', '#7c3aed')
    .replace('--radius-base: 12px', '--radius-base: 16px'));
  await selectProductionTheme('src/theme.css');
  ng('build', 'consumer', '--configuration', 'production', '--progress=false');
  const customCss = await builtStyles();
  assert.match(customCss, /--kin-color-primary:\s*#7c3aed/);
  assert.match(customCss, /--radius-base:\s*16px/);
  assert.match(customCss, /--kin-btn-/);
} finally {
  await rm(prefix, { recursive: true, force: true });
}
