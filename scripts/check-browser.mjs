import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const docs = resolve('dist/docs/browser');
const origin = 'http://thehoperitual-ui.test';
const mimeTypes = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL } : {}),
});
const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(10000);
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));

await page.route('**/*', async (route) => {
  const { origin: requestOrigin, pathname } = new URL(route.request().url());
  if (requestOrigin !== origin) return route.abort();
  const filename = resolve(docs, `.${pathname}`, ...(extname(pathname) ? [] : ['index.html']));
  if (!filename.startsWith(docs + sep)) return route.abort();
  try {
    await route.fulfill({ body: await readFile(filename), contentType: mimeTypes[extname(filename)] });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await route.fulfill({ status: 404, body: await readFile(resolve(docs, '404.html')), contentType: mimeTypes['.html'] });
  }
});

// Pages are prerendered, so wait for the lazy chunks before interacting with them.
const open = (url) => page.goto(url, { waitUntil: 'networkidle' });

async function scan(name, target) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const violations = await page.evaluate(async (selector) => {
    const result = await window.axe.run(selector, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
    });
    return result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
  }, target);
  assert.deepEqual(violations, [], `${name} reported axe violations`);
}

try {
  await open(`${origin}/components/checkbox`);
  const checkbox = page.getByRole('checkbox', { name: 'Check me!' });
  assert.equal(await checkbox.isChecked(), true);
  await checkbox.press('Space');
  await page.getByRole('checkbox', { name: 'Check me!', checked: false }).waitFor();
  assert.equal(await page.getByRole('checkbox', { name: 'Disabled', exact: true }).isDisabled(), true);
  await scan('Checkbox examples', 'main');
  console.log('Checkbox keyboard, native disabled state, and axe passed.');

  await open(`${origin}/components/select`);
  const select = page.locator('kin-select').first();
  await select.focus();
  await page.keyboard.press('ArrowDown');
  let panel = page.getByRole('listbox', { name: 'Favorite Food' });
  await panel.waitFor();
  assert.equal(await select.getAttribute('aria-controls'), await panel.getAttribute('id'));
  assert.equal(await select.getAttribute('aria-activedescendant'), await panel.getByRole('option', { name: /pizza/i }).getAttribute('id'));

  const burgerId = await panel.getByRole('option', { name: /burger/i }).getAttribute('id');
  await select.press('ArrowDown');
  await page.locator(`kin-select[aria-activedescendant="${burgerId}"]`).waitFor();
  await page.keyboard.press('Enter');
  await panel.waitFor({ state: 'detached' });
  await select.getByText('Burger', { exact: true }).waitFor();
  assert.equal(await select.evaluate((element) => document.activeElement === element), true);

  const multi = page.locator('kin-select').nth(1);
  await multi.focus();
  await page.keyboard.press('ArrowDown');
  const search = page.getByRole('combobox', { name: 'Search options' });
  await search.waitFor();
  panel = page.getByRole('listbox', { name: 'Toppings' });
  assert.equal(await panel.getAttribute('aria-multiselectable'), 'true');
  await search.fill('mush');
  await panel.getByRole('option', { name: 'Sausage' }).waitFor({ state: 'hidden' });
  assert.equal(await panel.getByRole('option').count(), 1);
  await page.keyboard.press('Enter');
  await panel.getByRole('option', { name: 'Mushrooms', selected: true }).waitFor();
  await scan('Searchable Select', '.cdk-overlay-pane');
  await page.keyboard.press('Escape');
  await panel.waitFor({ state: 'detached' });
  // The attribute can update just after the panel is removed, so wait for it.
  await page.waitForFunction((element) => element.getAttribute('aria-expanded') === 'false',
    await multi.elementHandle());
  assert.equal(await multi.evaluate((element) => document.activeElement === element), true);
  console.log('Select keyboard, search, focus restoration, and axe passed.');

  await open(`${origin}/components/tooltip`);
  const trigger = page.getByRole('button', { name: 'Hover me' });
  await trigger.hover();
  const tooltip = page.locator('kin-tooltip-panel');
  await tooltip.waitFor();
  await tooltip.hover();
  await page.waitForTimeout(200);
  assert.equal(await tooltip.isVisible(), true, 'Tooltip stays visible over its panel');
  await page.keyboard.press('Escape');
  await tooltip.waitFor({ state: 'detached' });
  await trigger.focus();
  await tooltip.waitFor();
  const describedBy = (await trigger.getAttribute('aria-describedby'))?.split(' ') ?? [];
  assert(describedBy.length > 0);
  assert(await page.evaluate((ids) => ids.some((id) =>
    document.getElementById(id)?.textContent?.includes('This is a basic tooltip')), describedBy));
  await scan('Tooltip examples', 'main');
  console.log('Tooltip hover, focus, dismissal, and axe passed.');

  await open(`${origin}/components/dialog`);
  const dialogTrigger = page.getByRole('button', { name: 'Open Basic Dialog' });
  await dialogTrigger.click();
  const dialog = page.getByRole('dialog', { name: 'Example dialog' });
  await dialog.waitFor();
  await scan('Dialog', '.cdk-overlay-pane');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert.equal(await dialogTrigger.evaluate((element) => document.activeElement === element), true);
  console.log('Dialog accessible name, focus restoration, and axe passed.');

  await open(`${origin}/components/bottomsheet`);
  const sheetTrigger = page.getByRole('button', { name: 'Open Basic BottomSheet' });
  await sheetTrigger.click();
  const sheet = page.getByRole('dialog', { name: 'File actions' });
  await sheet.waitFor();
  await sheet.getByRole('button', { name: 'Share', exact: true }).focus();
  await scan('Bottom sheet', '.cdk-overlay-pane');
  await page.keyboard.press('Escape');
  await sheet.waitFor({ state: 'detached' });
  assert.equal(await sheetTrigger.evaluate((element) => document.activeElement === element), true);
  assert.deepEqual(errors, [], 'Docs runtime errors');
  console.log('Bottom sheet actions, focus restoration, and axe passed.');
} finally {
  await browser.close();
}
