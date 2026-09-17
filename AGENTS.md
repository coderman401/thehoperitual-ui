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
- Prefer inline templates for small components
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

## Stack

- Angular 21+, TypeScript strict mode
- ng-packagr, multi-entry-point single library (not Nx, unless told
  otherwise)
- Vitest for unit tests, axe-core for accessibility checks
- CSS custom properties for theming. SCSS `@use` is fine for authoring
  tokens, but the compiled output must expose plain CSS custom properties
  so consumers can theme without needing Sass.
- No Bootstrap/Tailwind/CSS framework inside shipped component styles.
  Tailwind is fine inside the `demo/` app only, never in the library itself.

## Architecture layers

1. `tokens/` — CSS custom properties only (color, spacing, radius,
   elevation, motion). Check here before hardcoding any visual value. **Always check and memorize existing CSS custom properties (e.g. `--radius-md`, `--shadow-md`) by searching the `tokens/` directory before using them. NEVER invent or hallucinate undefined variables.**
2. `primitives/` — internal only, never published as a standalone entry
   point. Thin wrappers around Angular CDK Overlay/Portal/a11y and Angular
   Aria patterns that the public components build on.
3. `components/<name>/` — one folder per public component: the component,
   its demo page, `.spec.ts`, and a short README (props, slots, a11y notes).

## Conventions

- Every component: `ChangeDetectionStrategy.OnPush`, host bindings via the
  `host: {}` object in `@Component`, not `@HostBinding`/`@HostListener`.
- Public API kept intentionally small — expose signal inputs/outputs, not
  internal state.
- Every change to a component should update its `.spec.ts` and, if it
  completes a roadmap task, the matching checkbox in `ROADMAP.md`.
- **Linting:** All new files and existing file updates MUST follow the repository's linting rules. `npm run lint` before finishing any task to ensure no errors are introduced.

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
