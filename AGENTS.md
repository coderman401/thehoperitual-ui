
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
- **Focus Rings & Contrast:** Always provide high-contrast keyboard focus indicators (`:focus-visible`). Do NOT rely solely on background-color shifts or low-opacity box-shadows. Ensure a strict 3:1 WCAG contrast ratio by shifting the `border-color` to a highly visible semantic color *alongside* any glowing `box-shadow` effects.
