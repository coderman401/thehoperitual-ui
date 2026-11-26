# Hope Ritual UI for Angular

Hope Ritual UI (`@thehoperitual/ui`) provides standalone, signal-based UI components for Angular 21.2, along with CSS design tokens and light and dark themes. Import each component from its own entry point.

## Install

For a local build, run `npm run pack:local` in the Hope Ritual UI checkout. In your Angular app, install the resulting tarball with `npm install /path/to/thehoperitual-ui-1.0.0.tgz`, then run `npx ng add @thehoperitual/ui`. The tarball includes the compiled token and theme CSS.

After publication, install and configure the package directly from npm.

```sh
ng add @thehoperitual/ui
```

Use `--project <name>` to select an application in a multi-app workspace. The schematic adds global token and theme styles and supports `--add-theme-toggle` for an optional browser-persisted theme service.

For manual setup, install the tarball or run `npm install @thehoperitual/ui` after publication. Add the base tokens and a theme before your app stylesheet in `angular.json`.

```json
[
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "node_modules/@thehoperitual/ui/tokens/theme.css",
  "src/styles.scss"
]
```

The package supports Angular framework versions starting at 21.2.26 within Angular 21. Use matching Angular framework packages and satisfy the CDK, Angular Aria, Angular Forms, and RxJS peer ranges in the package manifest. Load Material Symbols Rounded if you use `kin-icon` or components that include it.

## Generate a custom theme

```sh
npx --no-install thehoperitual-theme --primary "#58cc02" --secondary "#1cb0f6" --out src/theme.css
```

In your app's build styles, replace the default `theme.css` entry with `src/theme.css` and keep the base tokens entry.

## Use a component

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

- [Installation guide](https://thehoperitual-ui.web.app/#install)
- [Customize themes](https://thehoperitual-ui.web.app/theming)
- [Browse Angular components](https://thehoperitual-ui.web.app/#components-title)
- [Build a palette](https://thehoperitual-ui.web.app/theme-builder)
- [Read the machine-readable docs index](https://thehoperitual-ui.web.app/llms.txt)

## Add the developer skill

Copy the packaged skill into your application's project skills folder. Codex discovers skills under `.agents/skills`. For another agent, use its project skill location.

```sh
mkdir -p .agents/skills
cp -R node_modules/@thehoperitual/ui/skills/thehoperitual-ui .agents/skills/
```

Then ask your agent to use the `thehoperitual-ui` skill. It includes setup, component imports, form bindings, theming, and accessibility checks.

## License

[MIT](./LICENSE)
