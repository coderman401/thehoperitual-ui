You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorator
- Prefer inline templates for small components ( template having not more than 5 to 10 lines only)
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection

## Hard constraints — do not violate without asking first

- **Angular 21+ only.** No backwards-compat shims for older versions.
- **Standalone + signals only.** No NgModules. Use `input()`, `output()`,
  `model()` — never the `@Input()`/`@Output()` decorators.
- **Zoneless-first.** Assume no Zone.js is present. Never depend on implicit
  change detection; use signals and `ChangeDetectionStrategy.OnPush`.
- **No `@angular/animations`.** It's deprecated. All motion is native CSS
  (`animate.enter` / `animate.leave` + transitions/keyframes) driven by the
  motion tokens in `tokens/`. Never import the animations package.
- **No incidental runtime dependencies.** Before adding any npm package to a
  published entry point, ask first. No lodash/moment/heavy utility belts.
- **One entry point per component.** Each public component (`button`,
  `input`, `modal`, …) is its own ng-packagr secondary entry point. Never
  add a barrel `index.ts` that re-exports the whole library — that breaks
  the "import only what you use" guarantee this library exists for.
- **Accessibility is not optional.** Every interactive component must be
  fully keyboard-operable and pass an axe-core check before it's "done."
  Build on Angular CDK (overlay, portal, a11y) and Angular Aria (listbox,
  menu, tabs, combobox, accordion patterns) instead of hand-rolling
  keyboard handling or focus management.
- **Styling.**. Strictly avoid inline styles for libs and docs both. 
  Check `projects/core/tokens/_variables.scss` and `_derived.scss` for an existing CSS token before creating or using one. 
  Component tokens (`--kin-<name>-*`) go in the `derived-tokens` mixin in `_derived.scss`; theme-independent global tokens go in `_variables.scss`. Declare tokens nowhere else.

## Design guide — required for every component

`DESIGN.md` at the repository root is the design guideline for this library.

- **Before** creating a new component, or changing how an existing one looks or behaves, read `DESIGN.md` in full and follow it.
- A request for a new component always includes its doc page, even when the request does not mention one. Build both, register them (DESIGN.md section 11) and run the checks (section 12).
- If a request conflicts with `DESIGN.md`, say so and ask before building. Do not add an exception on your own.

## Stack

- Angular 21+, TypeScript strict mode
- ng-packagr, multi-entry-point single library (not Nx, unless told
  otherwise)
- CSS custom properties for theming. SCSS `@use` is fine for authoring
  tokens, but the compiled output must expose plain CSS custom properties
  so consumers can theme without needing Sass.
- No Bootstrap/Tailwind/CSS framework inside shipped component styles.

## Architecture layers

1. `primitives/` — internal only, never published as a standalone entry
   point. Thin wrappers around Angular CDK Overlay/Portal/a11y and Angular
   Aria patterns that the public components build on.
2. `components/<name>/` — one folder per public component: the component,
   its docs page,  and a README (props, slots, a11y notes).
3. Public API kept intentionally small — expose signal inputs/outputs, not
  internal state.


## Forms Architecture Requirements

- ALL input/value-related form components MUST implement a custom ControlValueAccessor interface (like extending `KinFormControl<T>`).
- ALL form components MUST universally support four binding methods natively:
  1. Template-driven forms (`[(ngModel)]`)
  2. Reactive forms (`[formControl]`, `formControlName`)
  3. Signal forms (`@angular/forms/signals` using `[formField]`)
  4. Signal model two-way binding (using Angular's native `model()` input like `[(value)]="sig"`)

## Strict Accessibility (A11y) & ARIA Rules

- **Native over ARIA:** When building interactive controls (checkboxes, radios, etc.), ALWAYS use a visually hidden native `<input>` element (`@include sr-only;`) rather than relying on generic `<div>` elements with `role="..."`. This guarantees perfect native screen-reader parsing, native keyboard tabbing/arrow-keys, and native form submission behavior.
- **WAI-ARIA Polish:** Only use ARIA attributes to supplement native inputs when necessary (e.g. `aria-checked="mixed"` for indeterminate states). When a state is strictly native (true/false), avoid redundant ARIA attributes that cause screen-readers to double-speak (e.g., if it's a native checkbox, don't output `aria-checked="true|false"`; output `null` instead).
- **Focus Rings & Contrast:** Always provide high-contrast keyboard focus indicators (`:focus-visible`). Do NOT rely solely on background-color shifts or low-opacity box-shadows. Ensure a strict 3:1 WCAG contrast ratio by shifting the `border-color` to a highly visible semantic color _alongside_ any glowing `box-shadow` effects.


## Docs Project
 - Follow this rules when creating new doc page or updating existing one.
 - Same as lib avoid inline styling, use class instead.
 - don't add class to div without checking if the style is already exist for that class or not.
 - I have created `doc-page.ts` and `sidebar.ts` under layout folder to provide a shared layout across the app.
 -  When creating a new doc page for any component, use the `<doc-page>` and extend documentation
 - Follow this rules for documentation: 
   1. there will be 2 Tabs for Documentation Overview and API (use <kin-tabs></kin-tabs>)
   2. Overview Tabs contains the Basic Usage, Working Examples for each property and variations of component along with code, the code should be bind under `<doc-code-block>` component.
   3. API tabs should have `<doc-import-block>` for showing the import path of particular component/directive/service, `<doc-api-table>` for showing the properties, events, etc. 