# The Hope Ritual UI design guide

Read this before creating a component or changing how one looks. It says how a component should
look, move and behave, and what "done" means: the component **and** its doc page.

The coding rules in `.claude/CLAUDE.md` (mirrored in `AGENTS.md`, `.gemini/GEMINI.md` and
`.github/copilot-instructions.md`) still apply. This file does not repeat them all.

## 1. What this system feels like

A playful classroom: friendly, chunky, physical. Controls feel like keys you can press. Everything
else stays flat and quiet.

**The one memorable thing is the pressable edge.** A thing you can press carries a solid bottom
edge that collapses under the pointer and springs back. Spend boldness there and nowhere else.

| Principle | In practice |
| --- | --- |
| One corner radius | `--radius-base` for anything you touch. `--radius-inner` for controls under 32px tall. `--radius-full` only for circles and pills. |
| Depth is a border | A thicker bottom border, never a shadow. No gradients, blur or translucency. |
| One rhythm | Spacing comes from the 4px grid (`--space-*`). |
| Open tracking | Text uses `--letter-spacing-base`. Only display type tightens. |
| Colour means something | Neutral surfaces by default. A semantic colour marks an action, a selection or a status. |

If a new component needs something these principles forbid, stop and ask. Do not add an exception
on your own.

## 2. Start here: what kind of thing is it?

Pick the closest kind first. It decides most of the design. A component with several parts can use
one kind per part (a select is a field that opens a floating surface).

| Kind | Examples in the library | Border | Depth | Radius | Native element |
| --- | --- | --- | --- | --- | --- |
| **Pressable action** | Button, interactive Card | `--kin-border-width` | `m.pressable` | `--radius-base` | `<button>`, `<a>` |
| **Field** | Input, Textarea, Select trigger | `--kin-border-width`, `--kin-color-outline` | flat | `--radius-base` | `<input>`, `<textarea>` |
| **Choice control** | Checkbox, Radio, Switch | `--kin-border-width`, `--kin-color-outline` | flat | `--radius-inner` or full | hidden native `<input>` |
| **Static surface** | Card, Alert, Table, List | `--kin-hairline`, `--kin-color-outline-variant` | flat | `--radius-base` | semantic HTML |
| **Floating surface** | Dialog, Select panel, Toast | `--kin-floating-border` | `border-bottom: var(--kin-floating-edge)` | `--radius-base` | CDK Overlay or Dialog |
| **Small indicator** | Badge, Chip | `--kin-border-width` if bordered | flat | `--radius-inner` | `<span>`, `<button>` if selectable |

Before writing code, state in a few lines: the kind, the native element, the inputs and outputs,
the new tokens, and the nearest existing component. Read that component's source and follow it.
If the request leaves behaviour open, ask.

## 3. Colour

Components use `--kin-color-*` tokens only. Never write a hex, `rgb()` or named colour, and never
write a `[data-theme='dark']` selector: the tokens already change with the theme.

For each of `primary`, `secondary`, `tertiary`, `success`, `danger`, `warning` and `info`:

| Token | Use it for |
| --- | --- |
| `--kin-color-<c>` | Fill of a button or checked control |
| `--kin-color-on-<c>` | Text and icons on that fill |
| `--kin-color-<c>-hover`, `-active` | Fill on hover, fill while pressed |
| `--kin-color-<c>-edge` | Bottom edge of a filled pressable |
| `--kin-color-<c>-text` | Coloured text or icons on a surface |
| `--kin-color-<c>-border` | Coloured outlines |
| `--kin-color-<c>-ring` | Focus ring |
| `--kin-color-<c>-subtle` | Hover tint, selected row or option |
| `--kin-color-<c>-container` | Selected chip or tag |
| `--kin-color-<c>-contrast` | Text on `-subtle` or `-container` |

Neutrals:

| Token | Use it for |
| --- | --- |
| `--kin-color-surface`, `--kin-color-on-surface` | Default background and text |
| `--kin-color-on-surface-variant` | Secondary text, hints, placeholders |
| `--kin-color-surface-hover`, `-active`, `-muted` | Hover, pressed, and recessed areas |
| `--kin-color-outline` | Borders that identify a control (3:1) |
| `--kin-color-outline-variant` | Decorative borders and dividers |

Two mistakes that fail contrast:

- `--kin-color-primary` as text colour. Use `--kin-color-primary-text`.
- `--kin-color-outline-variant` as the only border of a field or checkbox. Use `--kin-color-outline`.

Semantic colour inputs are named `color`. Offer `primary`, `secondary`, `success`, `warning` and
`danger` (the `$semantic-colors` list in `tokens/_shared.scss`). Add `info` or `neutral` only when
the component conveys status. Generate the variants with `@each`, not by hand.

## 4. Type

The family is `--font-family-primary` (Nunito). Set `font-family: inherit` on native controls.

| Role | Size | Weight |
| --- | --- | --- |
| Caption, hint, small control | `--font-size-xs` | `--font-weight-regular` |
| Body, default control | `--font-size-sm` | `--font-weight-regular` |
| Large control | `--font-size-md` | `--font-weight-regular` |
| Component title | `--font-size-lg` or `--font-size-xl` | `--font-weight-bold` |
| Control label that acts (button, chip, tab) | by size | `--font-weight-bold` |

- Line height: `--line-height-tight` for titles, `--line-height-normal` otherwise.
- Letter spacing: `--letter-spacing-base`.
- Uppercase belongs to Button only, through `--kin-btn-text-transform`. Everything else is
  written and shown in sentence case.
- Icons are `<kin-icon>` (Material Symbols Rounded).

## 5. Size and space

- Components with sizes offer `sm`, `md` (default) and `lg` through a `size` input.
- Padding and gaps use `--space-*`. No other spacing values.
- A pointer target is at least 24 by 24px.
- A pressable reserves its border and edge in every variant, so changing variant never moves layout.
- Content wraps. Test a long label and a 320px wide container; nothing may overflow.
- Prefer logical properties (`margin-inline-start`, `padding-block`).

## 6. States

Design every state that applies before calling the component done.

| State | Treatment |
| --- | --- |
| Hover | Fill moves to `-hover`, or a transparent control gets `-subtle` / `surface-hover` |
| Pressed | Pressables collapse the edge (`m.pressable` does this) |
| Focus | `m.focus-ring`: solid 3px outline in a `-ring` colour. Fields also change `border-color` |
| Selected or checked | A second cue besides colour: a mark, an icon, an indicator or a border |
| Disabled | `@include m.disabled`, plus the native `disabled` attribute |
| Invalid | `--kin-color-danger-border`, with a text message linked by `aria-describedby` |
| Loading | Spinner marked `aria-hidden`, `aria-busy` on the host, no layout shift |
| Empty | One sentence saying what is missing and what to do next |

`m.focus-ring` sets `border-radius` while focused, so pass the component's own radius as the second
argument: `@include m.focus-ring(var(--kin-color-primary-ring), var(--kin-chip-border-radius));`.

For a hidden native input, draw the ring on the visual box:

```scss
.kin-name__label:has(.kin-name__native:focus-visible) .kin-name__box {
  @include m.control-focus-ring(var(--kin-name-focus-ring-color));
}
```

## 7. Motion

Motion answers something the person did and shows what changed. Nothing animates on page load or
loops for decoration (spinners and indeterminate progress excepted).

| Moment | Duration | Easing |
| --- | --- | --- |
| Hover, colour change | `--duration-fast` | `--ease-out` |
| Open, close, expand | `--duration-base` | `--ease-out` |
| Large surface (toast, sheet) | `--duration-slow` | `--ease-out` |
| Press and release | built into `m.pressable` | `--ease-pop` on release |

- Enter and leave use `animate.enter` and `animate.leave` with CSS. Never `@angular/animations`.
- Transition named properties, never `all`. Prefer `transform` and `opacity`.
- Every animation or movement has a `@media (prefers-reduced-motion: reduce)` rule in the
  component's own stylesheet.

## 8. Tokens

Search before adding: `projects/core/tokens/_variables.scss` and `_derived.scss`.

| What you are adding | Where it goes |
| --- | --- |
| Component token (`--kin-<name>-*`) | `derived-tokens` mixin in `tokens/_derived.scss` |
| Global value that no theme changes | `:root` in `tokens/_variables.scss` |
| Colour value | Nowhere. Themes are generated; reference an existing `--kin-color-*` |

Component tokens live in `_derived.scss` because a `var()` resolves where it is declared: the mixin
lets a theme applied to part of a page recolour the component.

- Name them `--kin-<name>-<part>-<property>-<state>`, for example
  `--kin-switch-thumb-background-checked`.
- Add a token for what a consumer would reasonably restyle: background, colour, border colour,
  radius, padding, gap. Not every declaration.
- Every default points at a global token, never a raw value.
- Colour variants reassign the component's tokens; the rules that paint stay written once.

```scss
  /* ── Stat ─────────────────────────────────────────────────── */
  --kin-stat-background: var(--kin-color-surface);
  --kin-stat-color: var(--kin-color-on-surface);
  --kin-stat-border-color: var(--kin-color-outline-variant);
  --kin-stat-border-radius: var(--radius-base);
  --kin-stat-padding: var(--space-4) var(--space-5);
```

## 9. Building the component

### Files

One folder per component at `projects/core/<name>/`:

```text
<name>.component.ts
<name>.component.html        only when the template is longer than about 10 lines
<name>.component.scss
<name>.component.spec.ts
public-api.ts                export * from './<name>.component';
ng-package.json              { "$schema": "../../../node_modules/ng-packagr/ng-package.schema.json",
                               "lib": { "entryFile": "public-api.ts" } }
README.md                    inputs, outputs, slots, accessibility notes
```

Consumers import from `@thehoperitual/ui/<name>`. Never re-export it from `projects/core/src`.

### Names

| Thing | Pattern |
| --- | --- |
| Element selector | `kin-<name>` |
| Directive on a native element | `button[kinName]` |
| Class and types | `<Name>Component`, `<Name>Color`, `<Name>Size` |
| CSS classes | `kin-<name>`, `kin-<name>__part`, `kin-<name>--modifier` |
| IDs | a module counter: `kin-<name>-${nextId++}` |

### Component shape

```ts
import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

export type StatColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type StatSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'kin-stat',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'hostClasses()' },
  template: `
    <span class="kin-stat__value">{{ value() }}</span>
    <span class="kin-stat__label">{{ label() }}</span>
  `,
  styleUrl: './stat.component.scss',
})
export class StatComponent {
  readonly value = input.required<string>();
  readonly label = input.required<string>();
  readonly color = input<StatColor>('primary');
  readonly size = input<StatSize>('md');

  protected readonly hostClasses = computed(
    () => `kin-stat kin-stat--${this.color()} kin-stat--${this.size()}`,
  );
}
```

Encapsulation is `None` across the library, so every selector starts with `.kin-<name>`.

### Style shape

```scss
@use '../tokens/mixins' as m;
@use '../tokens/shared' as s;

.kin-stat {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  box-sizing: border-box;
  padding: var(--kin-stat-padding);
  background: var(--kin-stat-background);
  color: var(--kin-stat-color);
  border: var(--kin-hairline) solid var(--kin-stat-border-color);
  border-radius: var(--kin-stat-border-radius);
  letter-spacing: var(--letter-spacing-base);

  &__value {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--line-height-tight);
  }

  @each $color in s.$semantic-colors {
    &--#{$color} .kin-stat__value {
      color: var(--kin-color-#{$color}-text);
    }
  }
}
```

A pressable adds the edge, then sets the colours:

```scss
.kin-tile {
  @include m.pressable;
  @include m.focus-ring(var(--kin-color-primary-ring), var(--kin-tile-border-radius));
  box-sizing: border-box;
  border-color: var(--kin-tile-border-color);
  border-radius: var(--kin-tile-border-radius);

  &[disabled],
  &[aria-disabled='true'] {
    @include m.disabled;
  }
}
```

### Form components

Anything that holds a value must work four ways: `[(ngModel)]`, `[formControl]` /
`formControlName`, `[formField]` (signal forms) and `[(value)]`.

- Extend `KinFormControl<T>` from `@thehoperitual/ui/core` and provide `NG_VALUE_ACCESSOR`.
- The value is a `model()` named `value`, or `checked` for a boolean.
- Combine the `disabled` input with `setDisabledState`.
- Call the touched callback on blur.
- Text-like controls also work inside `kin-form-field` (`KIN_FORM_FIELD_CONTROL`).

Follow `projects/core/checkbox/` for a boolean and `projects/core/input/` for a value.

### Accessibility

- Start from the native element. A choice control uses a visually hidden native `<input>`
  (`@include m.sr-only`).
- Composite widgets (listbox, menu, tabs, combobox, accordion) use Angular Aria. Overlays, focus
  trapping and positioning use Angular CDK. Do not hand-write keyboard handling these provide.
- Every control has an accessible name. Icon-only controls require `aria-label`.
- Overlays close on Escape and return focus to what opened them.
- Add ARIA only where native HTML cannot express the state.

## 10. The doc page

A component without a doc page is not finished.

Files: `projects/docs/src/app/pages/<name>/<name>-doc.ts` and `<name>-doc.html`. Selector
`doc-<name>`, class `<Name>DocComponent`. Copy the structure of `pages/switch/`.

```html
<doc-page
  title="Stat"
  description="One number with a label that says what it counts."
  usage="Use Stat for a figure people compare at a glance. For progress toward a goal, use Progress."
>
  <kin-tabs>
    <kin-tab-list size="lg" [(selectedTab)]="activeTab">
      <button kin-tab value="overview">Overview</button>
      <button kin-tab value="api">API</button>
    </kin-tab-list>

    <kin-tab-panel value="overview">
      <section class="doc-section">
        <h2 class="doc-section-title">Basic Usage</h2>
        <div class="doc-example">
          <div class="doc-example-row">
            <kin-stat value="12" label="Lessons finished" />
          </div>
        </div>
        <doc-code-block [code]="basicCode" language="html" />
      </section>
      <!-- one section per property or variation, then Accessibility -->
    </kin-tab-panel>

    <kin-tab-panel value="api">
      <doc-import-block importPath="@thehoperitual/ui/stat" importComponent="StatComponent" />
      <section class="doc-section">
        <h2 class="doc-section-title">API Reference</h2>
        <doc-api-table [properties]="inputs" />
      </section>
      <section class="doc-section">
        <h2 class="doc-section-title">Styling</h2>
        <doc-code-block [code]="stylingCode" language="css" />
        <doc-css-token-table label="Stat CSS tokens" [tokens]="cssTokens" />
      </section>
    </kin-tab-panel>
  </kin-tabs>
</doc-page>
```

**Overview tab**, in this order:

1. Basic Usage.
2. One section per input or variation that changes what people see: variants, colours, sizes,
   shapes, states (disabled, loading, invalid, empty), slots.
3. Form components: the four bindings, shown with `<doc-binding-code>`.
4. Accessibility: keyboard keys, what a screen reader announces, what the consumer must supply.

Each section has a live example in `.doc-example` and the matching code in `<doc-code-block>`. The
code shown must be the code that produces the example.

**API tab**: `<doc-import-block>`, then a `<doc-api-table>` for inputs and, with their own `label`,
for outputs, methods, slots or service options when they exist, then the CSS token table. Every
public member and every new token is listed, with its real type and default.

**Page rules**

- No inline styles. Use the `.doc-*` classes in `layout/doc-page.scss`. Add a `<name>-doc.scss`
  only when none of them fits.
- Section headings are `<h2 class="doc-section-title">`; the "On this page" list is built from them.
- Example content is realistic ("Lessons finished", not "Label 1").

**Words**: section headings use Title Case ("Basic Usage", "Label Position"), as the existing pages
do. Everything else is sentence case. Plain verbs. A button says what it does ("Save changes"), and the message
that follows uses the same word ("Saved"). Describe what a thing does; do not sell it.

## 11. Register it

| File | Add |
| --- | --- |
| `projects/docs/src/app/app.routes.ts` | Lazy route `components/<name>`, above `404` |
| `projects/docs/src/app/layout/nav.ts` | Entry in the right group, with an icon and `isNew: true` |
| `projects/docs/src/app/seo-pages.ts` | Title `Angular <Name>` and a one or two sentence description |
| `scripts/check-browser.mjs` | Open the new page, exercise the keyboard, run `scan()` |
| `.size-limit.json` | Entry for `dist/core/fesm2022/thehoperitual-ui-<name>.mjs` |
| `projects/core/README.md` | Name in the component list |
| `projects/core/skills/thehoperitual-ui/references/components.md` | Import example |
| `projects/core/CHANGELOG.md` | Line under the next version |

If a placeholder page already exists (Breadcrumb, Carousel), replace it and remove
`indexable: false`. Add the component to the list in `pages/home/home.ts` only if asked.

## 12. Done means

Use a Node version allowed by `engines` in `package.json`. Run these and read the output:

```bash
npm run lint
npm test
npm run build
npm run size
npm run docs:build
npm run test:browser
```

Then open the doc page (`npm run docs`) and check:

- [ ] Every example works with the keyboard alone, and focus is always visible.
- [ ] Light and dark both read clearly.
- [ ] Another colour preset still looks right (nothing is hard-coded).
- [ ] At 375px wide there is no sideways scroll.
- [ ] With reduced motion on, nothing moves.
- [ ] The component spec covers its behaviour; form components test all four bindings.

Report anything skipped or failing. Do not call the component done until it passes.

## 13. Older code you should not copy

Some shipped code predates these rules. Leave it alone unless asked, and do not imitate it.

| Where | What |
| --- | --- |
| Card `glass` variant | Shadow, blur, translucency and `#000` |
| Progress bar stripes | Gradient and `#fff` |
| Button `gradient` variant, `m.glass` mixin | Old names kept for compatibility |
| `--shadow-*`, `--sys-elevation-*` | Set to `none`; do not use |
| `--transition` | Transitions `all`; name the properties instead |
| Button, Badge, Card, Chip, dialog and sheet containers | No `OnPush`; new components set it |
| Docs focus styles using `--kin-color-primary` | Use `--kin-color-primary-ring` |
