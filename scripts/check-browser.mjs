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

  await open(`${origin}/components/button-toggle`);
  const term = page.getByRole('radiogroup', { name: 'Loan term', exact: true });
  await term.getByRole('radio', { name: '30 yrs' }).waitFor();
  assert.equal(await term.getByRole('radio', { name: '30 yrs' }).isChecked(), true);
  await term.getByRole('radio', { name: '30 yrs' }).focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await term.getByRole('radio', { name: '20 yrs' }).isChecked(), true);
  const channels = page.getByRole('group', { name: 'Notify me by', exact: true });
  await channels.getByRole('checkbox', { name: 'Text message' }).press('Space');
  assert.equal(await channels.getByRole('checkbox', { name: 'Text message' }).isChecked(), true);
  assert.equal(await channels.getByRole('checkbox', { name: 'Email', exact: true }).isChecked(), true);
  assert.equal(await page.getByRole('radiogroup', { name: 'Loan term, disabled', exact: true }).getByRole('radio').first().isDisabled(), true);
  await scan('Button Toggle examples', 'main');
  console.log('Button Toggle keyboard, selection, disabled state, and axe passed.');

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

  await open(`${origin}/components/slider`);
  const volume = page.getByRole('slider', { name: 'Volume', exact: true }).first();
  await volume.focus();
  assert.equal(await volume.inputValue(), '40');
  await page.keyboard.press('ArrowRight');
  assert.equal(await volume.inputValue(), '41');
  await page.keyboard.press('End');
  assert.equal(await volume.inputValue(), '100');
  await page.keyboard.press('Home');
  assert.equal(await volume.inputValue(), '0');

  // Pressing the middle of the track moves the thumb there and focuses it.
  const track = page.locator('kin-slider').first().locator('.kin-slider__control');
  await track.click();
  await page.waitForFunction((element) => Number(element.value) > 0, await volume.elementHandle());
  const middle = Number(await volume.inputValue());
  assert.ok(middle >= 45 && middle <= 55, `pressing the middle gave ${middle}`);
  assert.equal(await volume.evaluate((element) => document.activeElement === element), true);

  const minimum = page.getByRole('slider', { name: 'Price Minimum' });
  const maximum = page.getByRole('slider', { name: 'Price Maximum' });
  await minimum.focus();
  await page.keyboard.press('End');
  assert.equal(await minimum.inputValue(), await maximum.inputValue(), 'the low thumb stops at the high thumb');
  await scan('Slider examples', 'main');
  console.log('Slider keyboard, pointer, range order, and axe passed.');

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
  console.log('Bottom sheet actions, focus restoration, and axe passed.');

  await page.emulateMedia({ colorScheme: 'dark' });
  await open(`${origin}/theme-builder`);
  const cssValue = (locator, name) => locator.evaluate(
    (element, token) => getComputedStyle(element).getPropertyValue(token).trim(), name,
  );
  const root = page.locator('html');
  const preview = page.locator('.theme-preview');
  // The docs start light (index.html), even when the system prefers dark.
  assert.equal(await root.getAttribute('data-theme'), 'light');
  assert.equal(await cssValue(root, '--kin-color-background'), '#ffffff');
  assert.equal(await cssValue(preview, '--kin-color-background'), '#ffffff');
  assert.equal(await cssValue(preview, '--kin-table-header-background'), '#f7f7f7');

  await page.getByRole('switch', { name: 'Preview dark mode' }).press('Space');
  await page.locator('.theme-preview[data-theme="dark"]').waitFor();
  assert.equal(await cssValue(preview, '--kin-table-header-background'), '#2a3b43');

  await page.getByText('Feedback and accent colours', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Tertiary', exact: true }).fill('#0044cc');
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download theme.css' }).click();
  const download = await downloadEvent;
  assert.equal(download.suggestedFilename(), 'theme.css');
  const downloaded = await readFile(await download.path(), 'utf8');
  assert.match(downloaded, /--kin-color-tertiary: #0044cc/);

  await page.getByRole('tab', { name: 'Usage' }).click();
  await page.getByText('"src/theme.css"').waitFor();
  assert.equal(await page.getByText(/thehoperitual-theme|generateTheme/).count(), 0);

  // Switching themes swaps the stylesheet; light and dark stay on data-theme.
  const presetCss = await readFile('dist/core/tokens/themes/rose-violet.css', 'utf8');
  const [roseLight, roseDark] = [...presetCss.matchAll(/--kin-color-primary: (#\w+);/g)].map(([, hex]) => hex);
  const themeSelect = page.getByRole('combobox', { name: 'Colour theme' });
  const meadowLight = await cssValue(root, '--kin-color-primary');
  await themeSelect.selectOption('rose-violet');
  assert.equal(await cssValue(root, '--kin-color-primary'), roseLight);
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  assert.equal(await cssValue(root, '--kin-color-primary'), roseDark);
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  assert.equal(await cssValue(root, '--kin-color-primary'), roseLight);
  await themeSelect.selectOption('meadow');
  assert.equal(await cssValue(root, '--kin-color-primary'), meadowLight);

  await page.getByRole('tab', { name: 'Builder' }).click();
  const tertiary = await cssValue(root, '--kin-color-tertiary');
  await page.getByRole('button', { name: 'Try it on these docs' }).click();
  assert.equal(await themeSelect.inputValue(), 'custom');
  assert.notEqual(await cssValue(root, '--kin-color-tertiary'), tertiary);
  await page.getByRole('button', { name: 'Restore docs theme' }).click();
  assert.equal(await cssValue(root, '--kin-color-tertiary'), tertiary);
  // A builder theme must also win over the default preset in dark mode.
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  const defaultDark = await cssValue(root, '--kin-color-tertiary');
  await page.getByRole('button', { name: 'Try it on these docs' }).click();
  assert.notEqual(await cssValue(root, '--kin-color-tertiary'), defaultDark);
  await page.getByRole('button', { name: 'Restore docs theme' }).click();
  assert.equal(await cssValue(root, '--kin-color-tertiary'), defaultDark);
  assert.equal(await root.getAttribute('data-color-theme'), null);

  assert.deepEqual(errors, [], 'Docs runtime errors');
  console.log('Theme Builder downloads theme.css, and theme switching works without data-color-theme.');
} finally {
  await browser.close();
}
