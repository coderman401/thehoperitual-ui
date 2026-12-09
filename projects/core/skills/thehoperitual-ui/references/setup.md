# Install and theme The Hope Ritual UI

Use `ng add @thehoperitual/ui` in a supported Angular CLI workspace. For an unpublished build, run `npm run pack:local` in the The Hope Ritual UI checkout, install the resulting tarball in the Angular app, and run `npx ng add @thehoperitual/ui`. Use `--project <name>` when the application must be selected explicitly. For manual installation, use `npm install @thehoperitual/ui`.

The package declares Angular, Angular CDK, Angular Aria, Angular Forms, and RxJS peers. Follow the installed package manifest for exact ranges and keep Angular framework packages aligned. See the [installation guide](https://thehoperitual-ui.web.app/#install) and [theming reference](https://thehoperitual-ui.web.app/theming).

In an Angular CLI workspace, `ng add` configures `tokens.css`. Choose a preset from `tokens/themes/` and add it after the base tokens in the application's build `styles` array. The example uses Meadow. Load app styles last so they can override the tokens.

```json
[
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "node_modules/@thehoperitual/ui/tokens/themes/meadow.css",
  "src/styles.scss"
]
```

Keep the base tokens for typography, spacing, motion, default shape, and component tokens. Add a preset or a downloaded `theme.css` for light and dark colours and shape overrides. Load one theme file. The presets are `meadow`, `indigo-cyan`, `rose-violet` and `teal-amber` in `tokens/themes/`. Light is the default; set `data-theme="dark"` on `html` for dark mode. Themes do not follow the system setting unless the app sets that attribute itself. Put token overrides in global CSS, or scope them to the affected component. Use [Theme Builder](https://thehoperitual-ui.web.app/theme-builder) to export and preview a custom palette.

Load Material Symbols Rounded once, either by self-hosting it or by adding this stylesheet to the HTML head.

```html
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&amp;display=block">
```

For your own palette, download `theme.css` from the Theme Builder (or copy its CSS), save it in the app, and list it in `angular.json` in place of a preset, after `tokens.css`. The package ships no `theme.css`, command-line tool or theme import.

For server rendering, keep browser-only APIs such as local storage and clipboard access inside browser event handlers or Angular render callbacks.
