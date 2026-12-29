# The Hope Ritual UI for Angular

[![npm](https://img.shields.io/npm/v/@thehoperitual/ui)](https://www.npmjs.com/package/@thehoperitual/ui)

The Hope Ritual UI (`@thehoperitual/ui`) is a library of standalone UI components for Angular 21.2. Build with signal-based controls, import only the components you use, and pick a preset theme or build your own in the Theme Builder.

[Documentation](https://thehoperitual-ui.web.app) · [Theming](https://thehoperitual-ui.web.app/theming) · [Theme builder](https://thehoperitual-ui.web.app/theme-builder)

## Install

The Hope Ritual UI supports Angular 21.2.26 and later Angular 21 patches. In an Angular CLI app, run this command to install the package and configure the base tokens.

```sh
ng add @thehoperitual/ui
```

Use `--project <name>` to select an app in a multi-app workspace. Add `--add-theme-toggle` to generate a theme service.

### Manual installation

```sh
npm install @thehoperitual/ui
```

Keep the Angular framework packages on matching versions and satisfy the CDK, Angular Aria, Angular Forms and RxJS peer ranges. Then add the stylesheets described below.

## Use a component

Each component has its own entry point.

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';

@Component({
  selector: 'app-save-button',
  imports: [ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<button kinButton type="button">Save</button>',
})
export class SaveButton {}
```

## Design principles

- **One corner radius.** Every control uses `--radius-base`. Change it once and the whole library follows.
- **Depth is a border.** Things you press carry a solid bottom edge that springs back on release. Static surfaces get a hairline. No shadows, no gradients.
- **Accessible by construction.** Preset themes and the Theme Builder check supported text and outline pairs against their backgrounds.
- **Import only what you use.** Every component is its own entry point, built on signals and ready for zoneless apps.

## Components

Accordion, Alert, Avatar, Badge, Block UI, Bottom Sheet, Breadcrumb, Button, Button Toggle, Card, Checkbox, Chip, Confirm Dialog, Dialog, Divider, Drawer, Dropdown, Icon, Infinite Scroll, Input, List, Menu, Pagination, Progress, Radio, Select, Sidenav, Skeleton, Slider, Switch, Table, Tabs, Textarea, Toast, Tooltip and Virtual Scroll. See the [documentation](https://thehoperitual-ui.web.app) for examples and APIs.

## Theming

### Stylesheets

`ng add` configures the base tokens. Choose a preset from `tokens/themes/` and add it to your build styles in `angular.json`, after `tokens.css` and before your app stylesheet. This example uses Meadow.

```json
"styles": [
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "node_modules/@thehoperitual/ui/tokens/themes/meadow.css",
  "src/styles.scss"
]
```

`tokens.css` provides typography, spacing, motion, default shape, and component token definitions. A preset or your `theme.css` provides light and dark colour values and overrides the corner radius, pressable edge thickness, and control border width.

### Presets

Four presets ship with the library: `meadow`, `indigo-cyan`, `rose-violet` and `teal-amber`, each in `tokens/themes/<name>.css`. Use one at a time; the base tokens carry no colours. To change preset, replace the file:

```json
"styles": [
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "node_modules/@thehoperitual/ui/tokens/themes/rose-violet.css",
  "src/styles.scss"
]
```

### Light and dark

Every theme has a `[data-theme="light"]` and a `[data-theme="dark"]` block. Light is the default. Set `data-theme="dark"` on `<html>` for dark mode.

```html
<html data-theme="dark">
```

```ts
import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';

@Component({
  selector: 'app-theme-toggle',
  imports: [ButtonComponent],
  template: '<button kinButton type="button" (click)="toggle()">Toggle theme</button>',
})
export class ThemeToggle {
  private readonly document = inject(DOCUMENT);

  toggle() {
    const root = this.document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  }
}
```

Themes don't follow the operating system on their own. To do that, set the attribute yourself, for example in your root component:

```ts
constructor() {
  const document = inject(DOCUMENT);
  afterNextRender(() => {
    const dark = document.defaultView?.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  });
}
```

### Typography and icons

Load Nunito for the default typography, or set `--font-family-primary` to your own font.

```html
<link
  href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800;900&display=swap"
  rel="stylesheet"
/>
```

Load Material Symbols Rounded if you use `kin-icon` or a component that renders it.

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
  rel="stylesheet"
/>
```

### Make your own colours

Open the [Theme Builder](https://thehoperitual-ui.web.app/theme-builder), choose your colours and shape, and check how they look. Then download `theme.css` or copy the CSS into a new file. It holds light and dark colour values, `--radius-base`, `--kin-edge-width` and `--kin-border-width`.

Save it as `src/theme.css` and list it in `angular.json` in place of a preset:

```json
"styles": [
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "src/theme.css",
  "src/styles.scss"
]
```

The library does not ship a `theme.css`; this is the file you download.

### Shape: radius, outline and edge

`--radius-base` is the only corner radius. Controls under 32px tall use `--radius-inner`, which is half of it. Raised buttons, cards and the active page carry a solid bottom edge of `--kin-edge-width` that collapses when pressed.

```css
:root {
  --radius-base: 12px;      /* the one corner radius; small controls use half */
  --kin-border-width: 2px;  /* controls you press or type into */
  --kin-hairline: 2px;      /* static surfaces: cards, dividers, tables */
  --kin-edge-width: 4px;    /* solid bottom edge on raised controls; 0 = flat */
}
```

Override a component token on any element or class to restyle just that part of the page:

```css
.toolbar {
  --kin-btn-border-radius: var(--radius-inner);
  --kin-btn-text-transform: none;
}
```

### Token reference

Colour roles exist for each of `primary`, `secondary`, `tertiary`, `success`, `danger`, `warning` and `info`:

| Token | Use |
|---|---|
| `--kin-color-<name>` | Fill for buttons and checked controls |
| `--kin-color-on-<name>` | Label on the fill (4.5:1 or more) |
| `--kin-color-<name>-hover` | Fill on hover |
| `--kin-color-<name>-active` | Fill while pressed |
| `--kin-color-<name>-edge` | Solid bottom edge of raised controls |
| `--kin-color-<name>-text` | Coloured text on the surface (4.5:1 or more) |
| `--kin-color-<name>-border` | Outlines and focus rings (3:1 or more) |
| `--kin-color-<name>-subtle` | Light tinted background |
| `--kin-color-<name>-container` | Stronger tint for selected chips and tags |
| `--kin-color-<name>-contrast` | Text on the tints (7:1 or more) |

Surfaces and text use `--kin-color-background`, `--kin-color-on-background`, `--kin-color-surface`, `--kin-color-on-surface`, `--kin-color-on-surface-variant`, `--kin-color-outline` (form controls) and `--kin-color-outline-variant` (dividers).

Spacing follows a 4px grid, from `--space-1` (0.25rem) to `--space-12` (6rem). Type sizes include `--font-size-xs` (13px), `--font-size-sm` (15px), `--font-size-lg` (19px), `--font-size-2xl` (32px), `--font-size-3xl` (48px) and `--font-size-4xl` (64px).

## Developer skill

Copy the packaged skill into your application's skills folder. Codex discovers skills under `.agents/skills`; for another agent, use its project skill location.

```sh
mkdir -p .agents/skills
cp -R node_modules/@thehoperitual/ui/skills/thehoperitual-ui .agents/skills/
```

Then ask your agent to use the `thehoperitual-ui` skill. A [machine-readable docs index](https://thehoperitual-ui.web.app/llms.txt) is also available.

## Release notes

See [CHANGELOG.md](./CHANGELOG.md).

## License

[MIT](./LICENSE)
