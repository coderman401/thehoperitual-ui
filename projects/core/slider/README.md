# Slider

Pick a number, or a low and high number, by dragging a thumb or pressing keys.

```ts
import { KinSliderComponent } from '@thehoperitual/ui/slider';
```

```html
<kin-slider aria-label="Volume" [(value)]="volume" />

<kin-slider aria-label="Price" [range]="true" [step]="5" [discrete]="true" [(value)]="price" />
```

Works with `[(ngModel)]`, `[formControl]` / `formControlName`, `[formField]` and `[(value)]`.

| Input | Values | Default |
| --- | --- | --- |
| `value` | `number`, or `[low, high]` with `range` | `min` |
| `min`, `max`, `step` | Numbers. The value snaps to `step`. | `0`, `100`, `1` |
| `range` | Two thumbs that cannot cross | `false` |
| `discrete` | Show the value above a thumb only while hovered, focused or dragged | `false` |
| `showLabel` | Keep the value above each thumb all the time and leave room for it | `false` |
| `showTicks` | A mark at every step (left out above 50 steps) | `false` |
| `displayWith` | `(value: number) => string` for the label and screen readers | `String` |
| `color` | `primary`, `secondary`, `success`, `warning`, `danger` | `primary` |
| `size` | `sm`, `md`, `lg` | `md` |
| `disabled` | Turn the slider off | `false` |
| `name` | Name of the native input, to submit with a form | Empty |
| `aria-label`, `aria-labelledby` | Accessible name (required) | Empty |
| `startLabel`, `endLabel` | Names of the two range thumbs, added to the label | `Minimum`, `Maximum` |

| Output | Fires |
| --- | --- |
| `valueChange` | On every change while dragging or pressing keys |
| `valueCommitted` | Once, when a drag ends or a key press settles |

## Accessibility

- Each thumb is a visually hidden native `<input type="range">`, so screen readers announce a slider
  with its value and the browser handles Arrow, Page Up/Down, Home and End.
- A range slider names its thumbs "Minimum" and "Maximum" after your label.
- The focus ring is drawn on the thumb for keyboard focus only.
- Give every slider an `aria-label` or `aria-labelledby`.
