# Button toggle

A joined row of options where one (or several) can be on. Use it for a choice that changes what you
see straight away, such as a loan term or a view mode.

```ts
import { ButtonToggleGroupComponent, ButtonToggleComponent } from '@thehoperitual/ui/button-toggle';
```

```html
<kin-button-toggle-group aria-label="Loan term" [(value)]="term">
  <kin-button-toggle value="10">10 yrs</kin-button-toggle>
  <kin-button-toggle value="15">15 yrs</kin-button-toggle>
  <kin-button-toggle value="20">20 yrs</kin-button-toggle>
</kin-button-toggle-group>

<kin-button-toggle-group multiple variant="elevated" aria-label="Notify me by" [(value)]="channels">
  <kin-button-toggle value="email">Email</kin-button-toggle>
  <kin-button-toggle value="sms">Text</kin-button-toggle>
</kin-button-toggle-group>
```

## `kin-button-toggle-group` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `ModelSignal<unknown>` | `null` | The selected value, or an array of values with `multiple`. |
| `multiple` | `boolean` | `false` | Allow any number of toggles to be on. |
| `variant` | `'outlined' \| 'elevated'` | `'outlined'` | `elevated` adds a solid bottom edge, like Card. |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | Colour of the selected toggle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height and text size. |
| `fullWidth` | `boolean` | `false` | Fill the container and share the width equally. |
| `disabled` | `boolean` | `false` | Disable every toggle. |
| `name` | `string` | generated | Shared name of the native inputs. |

## `kin-button-toggle` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `unknown` (required) | none | What the group's value holds when this toggle is on. |
| `disabled` | `boolean` | `false` | Disable this toggle. |
| `ariaLabel` | `string` | none | Accessible name. Required for an icon-only toggle. |

Works with `[(ngModel)]`, `[formControl]` / `formControlName`, `[formField]` and `[(value)]`.

## Accessibility

- Each toggle is a visually hidden native `<input>`: a radio in single mode, a checkbox in multi mode.
  Arrow keys move through radios, Space turns a checkbox on or off.
- The group is a `radiogroup` (single) or `group` (multiple). Give it `aria-label` or
  `aria-labelledby`.
- A selected toggle shows a fill and a bar along its bottom, so colour is not the only cue.
- Focus is a 3px solid ring inside the toggle.
- Motion stops with `prefers-reduced-motion`.

## Styling

Override `--kin-button-toggle-*` tokens on the group. See the docs page for the full list.
