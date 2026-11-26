# Kinetic UI for Angular

Kinetic UI provides standalone, signal-based UI components for Angular 21.2, along with CSS design tokens and light and dark themes. Import each component from its own entry point.

## Install

For a local build, run `npm run pack:local` in the Kinetic UI checkout. In your Angular app, install the resulting tarball with `npm install /path/to/kinetic-ui-core-1.0.0.tgz`, then run `npx ng add @kinetic-ui/core`. The tarball includes the compiled token and theme CSS.

After publication, install and configure the package directly from npm.

```sh
ng add @kinetic-ui/core
```

Use `--project <name>` to select an application in a multi-app workspace. The schematic adds global token and theme styles and supports `--add-theme-toggle` for an optional browser-persisted theme service.

For manual setup, install the tarball or run `npm install @kinetic-ui/core` after publication. Add the base tokens and a theme before your app stylesheet in `angular.json`.

```json
[
  "node_modules/@kinetic-ui/core/tokens/tokens.css",
  "node_modules/@kinetic-ui/core/tokens/theme.css",
  "src/styles.scss"
]
```

The package supports Angular framework versions starting at 21.2.26 within Angular 21. Use matching Angular framework packages and satisfy the CDK, Angular Aria, Angular Forms, and RxJS peer ranges in the package manifest. Load Material Symbols Rounded if you use `kin-icon` or components that include it.

## Generate a custom theme

```sh
npx --no-install kinetic-theme --primary "#58cc02" --secondary "#1cb0f6" --out src/theme.css
```

In your app's build styles, replace the default `theme.css` entry with `src/theme.css` and keep the base tokens entry.

## Use a component

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Component({
  selector: 'app-save-button',
  imports: [ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<button kinButton type="button">Save</button>',
})
export class SaveButton {}
```

- [Installation guide](https://kinetic-ui-ang.web.app/#install)
- [Customize themes](https://kinetic-ui-ang.web.app/theming)
- [Browse Angular components](https://kinetic-ui-ang.web.app/#components-title)
- [Build a palette](https://kinetic-ui-ang.web.app/theme-builder)
- [Read the machine-readable docs index](https://kinetic-ui-ang.web.app/llms.txt)

## Add the developer skill

Copy the packaged skill into your application's project skills folder. Codex discovers skills under `.agents/skills`. For another agent, use its project skill location.

```sh
mkdir -p .agents/skills
cp -R node_modules/@kinetic-ui/core/skills/kinetic-ui .agents/skills/
```

Then ask your agent to use the `kinetic-ui` skill. It includes setup, component imports, form bindings, theming, and accessibility checks.

## License

[MIT](./LICENSE)
