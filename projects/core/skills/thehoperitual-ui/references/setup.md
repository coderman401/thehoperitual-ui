# Install and theme Hope Ritual UI

After publication, use `ng add @thehoperitual/ui` in a supported Angular CLI workspace. For an unpublished build, run `npm run pack:local` in the Hope Ritual UI checkout, install the resulting tarball in the Angular app, and run `npx ng add @thehoperitual/ui`. Use `--project <name>` when the application must be selected explicitly. For manual installation from the registry after publication, use `npm install @thehoperitual/ui`.

The package declares Angular, Angular CDK, Angular Aria, Angular Forms, and RxJS peers. Follow the installed package manifest for exact ranges and keep Angular framework packages aligned. See the [installation guide](https://thehoperitual-ui.web.app/#install) and [theming reference](https://thehoperitual-ui.web.app/theming).

For a manual Angular CLI setup, add the CSS paths to the application's build `styles` array. Load app styles last so they can override the tokens.

```json
[
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "node_modules/@thehoperitual/ui/tokens/theme.css",
  "src/styles.scss"
]
```

Use a preset such as `@thehoperitual/ui/tokens/themes/rose-violet.css` in place of the default theme and set `data-color-theme="rose-violet"` on `html`. Set `data-theme="light"` or `data-theme="dark"` on `html` to force a mode. Put token overrides in global CSS, or scope them to the affected component. Use [Theme Builder](https://thehoperitual-ui.web.app/theme-builder) to export and preview a custom palette.

Load Material Symbols Rounded once, either by self-hosting it or by adding this stylesheet to the HTML head.

```html
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&amp;display=block">
```

To generate your own palette in a consumer app, run `npx --no-install thehoperitual-theme --primary "#58cc02" --secondary "#1cb0f6" --out src/theme.css` and replace the default theme entry with the output file. Keep the base tokens stylesheet.

For server rendering, keep browser-only APIs such as local storage and clipboard access inside browser event handlers or Angular render callbacks.
