---
name: thehoperitual-ui
description: Implement, review, or debug Angular interfaces using The Hope Ritual UI or @thehoperitual/ui. Use when a task mentions The Hope Ritual UI, kin-* tags, kinButton, theme tokens, standalone component imports, overlays, or uses The Hope Ritual UI for Angular forms and overlays.
---

# The Hope Ritual UI

The Hope Ritual UI ships standalone Angular 21.2 components, CSS design tokens, and themes in `@thehoperitual/ui`.

1. Inspect the application's Angular and The Hope Ritual UI versions, existing theme styles, and form architecture. Use the lockfile and the installed package manifest to check compatibility. Ask before changing the application's Angular major version.
2. Import components from their specific secondary entry points and include each class or directive in the standalone component's `imports`. Check actual exports and types in the installed package when a name, selector, or input is uncertain.
3. Verify that global styles load the base tokens and a selected theme. Add a preset from `tokens/themes/` or a `theme.css` downloaded from the Theme Builder after `tokens.css`. Load Material Symbols Rounded when using icons or components that render them, including Select and Dialog.
4. Choose one binding mode per control. Preserve the application's existing form architecture. Use `[(value)]` for value models and `[(checked)]` for checkbox and switch models. Give interactive controls and icon-only actions accessible names.
5. Verify the application build and exercise the changed controls with the keyboard. For forms, test user input, initial and programmatic values, reset, and disabled state. For overlays, test opening, dismissal, and focus restoration.

Read [setup and theming](references/setup.md) for installation and styling. Read [component and forms examples](references/components.md) for imports, selectors, form bindings, and overlay examples. Use the relevant page in the [documentation index](https://thehoperitual-ui.web.app/llms.txt) for the full component API and examples.
