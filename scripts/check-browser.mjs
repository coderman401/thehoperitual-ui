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

  await open(`${origin}/components/menu`);
  const menuTrigger = page.getByRole('button', { name: 'Course options', exact: true });
  const menuItem = (name) => page.getByRole('menuitem', { name, exact: true });
  const focused = async (locator) => locator.evaluate((element) => element === document.activeElement);
  await menuTrigger.focus();
  await page.keyboard.press('Enter');
  await menuItem('Edit course').waitFor();
  assert.equal(await focused(menuItem('Edit course')), true);
  await page.keyboard.press('s');
  await page.keyboard.press('ArrowRight');
  await menuItem('Copy link').waitFor();
  assert.equal(await focused(menuItem('Copy link')), true);
  await scan('Open nested menu', 'body');
  await page.keyboard.press('ArrowLeft');
  await menuItem('Copy link').waitFor({ state: 'hidden' });
  assert.equal(await focused(menuItem('Share')), true);
  await page.keyboard.press('Escape');
  await menuItem('Share').waitFor({ state: 'hidden' });
  assert.equal(await focused(menuTrigger), true);
  await menuTrigger.click();
  await menuItem('Share').click();
  await menuItem('Send by email').click();
  await page.getByText('You picked "email".').waitFor();
  assert.equal(await focused(menuTrigger), true);
  await scan('Menu examples', 'main');
  console.log('Menu keyboard, nested menus, pointer selection, focus return, and axe passed.');

  await open(`${origin}/components/drawer`);
  const drawerTrigger = page.getByRole('button', { name: 'Filter lessons', exact: true });
  await drawerTrigger.focus();
  await page.keyboard.press('Enter');
  const drawer = page.getByRole('dialog', { name: 'Filter lessons' });
  await drawer.waitFor();
  assert.equal(await focused(drawer.getByRole('button', { name: 'Close' })), true);
  await page.keyboard.press('Shift+Tab');
  assert.equal(await focused(drawer.getByRole('button', { name: 'Show lessons' })), true);
  await scan('Open drawer', 'body');
  await drawer.getByRole('checkbox', { name: 'Maths' }).press('Space');
  await drawer.locator('.kin-checkbox--checked').waitFor();
  await drawer.getByRole('button', { name: 'Show lessons' }).press('Enter');
  await drawer.waitFor({ state: 'detached' });
  await page.getByText('Showing lessons in Maths.').waitFor();
  assert.equal(await focused(drawerTrigger), true);
  await scan('Drawer examples', 'main');
  console.log('Drawer focus trap, result, focus return, and axe passed.');

  await open(`${origin}/components/sidenav`);
  const mainNav = page.getByRole('navigation', { name: 'Main', exact: true });
  await mainNav.getByRole('button', { name: /^Practice/ }).press('Enter');
  await mainNav.locator('[aria-current="page"]', { hasText: 'Practice' }).waitFor();
  await scan('Sidenav beside the page', 'main');

  const variants = page.getByRole('radiogroup', { name: 'Variant', exact: true });
  for (const variant of ['Sidebar', 'Floating', 'Inset']) {
    await variants.getByRole('radio', { name: variant }).check({ force: true });
    await page.locator(`kin-sidenav.kin-sidenav--${variant.toLowerCase()}`).nth(variant === 'Sidebar' ? 1 : 0).waitFor();
    await scan(`Sidenav ${variant}`, 'main');
  }

  const foldNav = page.getByRole('navigation', { name: 'Collapsible example', exact: true });
  const foldModes = page.getByRole('radiogroup', { name: 'Collapsible', exact: true });
  assert.equal(await foldNav.getByRole('button', { name: /^Practice/ }).count(), 1);
  await foldModes.getByRole('radio', { name: 'Off canvas' }).check({ force: true });
  await foldNav.waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: 'Collapsible example navigation' }).press('Enter');
  await foldNav.waitFor();

  const hoverNav = page.getByRole('navigation', { name: 'Hover example', exact: true });
  const hoverToggle = page.getByRole('button', { name: 'Hover example navigation' });
  const hoverPage = page.locator('.kin-sidenav-layout:has(nav[aria-label="Hover example"])').locator('.kin-sidenav-layout__page');
  const pageLeft = async () => (await hoverPage.boundingBox()).x;
  const expanded = (value) => page.locator(`[aria-label="Hover example navigation"][aria-expanded="${value}"]`).waitFor();
  await hoverNav.scrollIntoViewIfNeeded();
  for (const from of ['Icons only', 'Off canvas']) {
    await page.getByRole('radiogroup', { name: 'Collapsed to' }).getByRole('radio', { name: from }).check({ force: true });
    await page.mouse.move(0, 0);
    await expanded(false);
    await page.waitForTimeout(400);
    const closedLeft = await pageLeft();
    // Clicking and hovering must end in the same layout.
    await hoverToggle.press('Enter');
    await page.waitForTimeout(400);
    const openLeft = await pageLeft();
    assert.ok(openLeft > closedLeft);
    await hoverToggle.press('Enter');
    await page.waitForTimeout(400);
    const box = await hoverPage.locator('..').boundingBox();
    await page.mouse.move(box.x + 6, box.y + box.height / 2);
    await expanded(true);
    await page.waitForTimeout(600);
    await expanded(true);
    assert.equal(await pageLeft(), openLeft);
    await scan(`Sidenav open on hover from ${from}`, 'main');
    await page.mouse.move(box.x + box.width - 20, box.y + box.height / 2);
    await expanded(false);
    await page.waitForTimeout(400);
    assert.equal(await pageLeft(), closedLeft);
  }
  await page.setViewportSize({ width: 600, height: 800 });
  const navTrigger = page.getByRole('button', { name: 'Main navigation', exact: true });
  await navTrigger.waitFor();
  assert.equal(await mainNav.count(), 0);
  await navTrigger.focus();
  await page.keyboard.press('Enter');
  await mainNav.waitFor();
  assert.equal(await focused(mainNav.getByRole('button', { name: /^Practice/ })), true);
  await scan('Sidenav over the page', 'body');
  await page.keyboard.press('Escape');
  await mainNav.waitFor({ state: 'hidden' });
  assert.equal(await focused(navTrigger), true);
  await page.setViewportSize({ width: 1280, height: 900 });
  console.log('Sidenav current page, variants, collapsing, open on hover, small screen panel, focus return, and axe passed.');

  await open(`${origin}/components/breadcrumb`);
  const trail = (name) => page.getByRole('navigation', { name, exact: true });
  assert.deepEqual(await trail('Breadcrumb').getByRole('link').allInnerTexts(), ['Home', 'Theming']);
  assert.equal(await trail('Breadcrumb').locator('[aria-current="page"]').innerText(), 'Theme Builder');
  assert.equal(await trail('Breadcrumb').locator('.kin-breadcrumb__separator[aria-hidden="true"]').count(), 2);
  await scan('Breadcrumb examples', 'main');
  const hiddenLevels = trail('Collapsed levels').getByRole('button', { name: 'Show hidden levels' });
  await trail('Collapsed levels').getByRole('link', { name: 'Home' }).focus();
  await page.keyboard.press('Tab');
  assert.equal(await focused(hiddenLevels), true);
  await page.keyboard.press('Enter');
  await menuItem('Theming').waitFor();
  await scan('Breadcrumb hidden levels', 'body');
  await page.keyboard.press('Escape');
  await menuItem('Theming').waitFor({ state: 'hidden' });
  assert.equal(await focused(hiddenLevels), true);
  await page.setViewportSize({ width: 320, height: 800 });
  // The page's tab list measures itself again after a resize, so wait for the settled layout.
  await page.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth);
  await page.setViewportSize({ width: 1280, height: 900 });
  // A template link goes through the router, so the page is not loaded again.
  await page.evaluate(() => { window.sameDocument = true; });
  await trail('Router links').getByRole('link', { name: 'Theming' }).press('Enter');
  await page.waitForURL(`${origin}/theming`);
  assert.equal(await page.evaluate(() => window.sameDocument), true);
  console.log('Breadcrumb landmark, current page, hidden levels, narrow screen, router links, and axe passed.');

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
  await themeSelect.locator('option[value="custom"]:checked').waitFor({ state: 'attached' });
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
