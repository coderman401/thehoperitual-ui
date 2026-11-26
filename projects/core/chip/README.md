# Chip

Compact elements that represent an input, attribute, or action. Used for tags, filters, choices, and status indicators.

## Import

```typescript
import { ChipComponent } from '@thehoperitual/ui/chip';

@Component({
  imports: [ChipComponent],
})
export class MyComponent {}
```

## Basic Usage

By default, chips render with a subtle border and colored text.

```html
<!-- Default neutral chip -->
<kin-chip>Status</kin-chip>

<!-- Semantic colors -->
<kin-chip color="primary">Primary</kin-chip>
<kin-chip color="success">Success</kin-chip>
```

## Sizes & Shapes

Chips support different sizes and can have sharp or rounded corners.

```html
<kin-chip size="sm">Small</kin-chip>
<kin-chip size="md">Medium</kin-chip>

<!-- Disable full rounding -->
<kin-chip [rounded]="false">Sharp Corners</kin-chip>
```

## Interactivity

Chips can act as interactive elements like checkboxes or removable tags.

### Selectable (Filters & Choices)
Set `selectable="true"` to allow users to toggle the chip. When selected, the chip becomes filled with a solid background and displays a checkmark. You can use two-way binding on the `selected` signal or listen to the `chipSelection` event.

```html
<kin-chip 
  [selectable]="true" 
  [(selected)]="isFilterActive"
>
  Selectable Filter
</kin-chip>
```

### Removable (Input Tags)
Set `removable="true"` to display a dismiss icon, which emits the `removed` event when clicked.

```html
<kin-chip 
  [removable]="true" 
  (removed)="onTagRemoved()"
>
  Removable Tag
</kin-chip>
```

## Customizing Icons

You can override the Material Symbols used for the check and remove icons:

```html
<kin-chip 
  [selectable]="true"
  [selected]="true"
  checkIcon="done_all"
>
  Custom Check
</kin-chip>

<kin-chip 
  [removable]="true"
  removeIcon="delete"
>
  Custom Remove
</kin-chip>
```

## API

### Inputs

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `'neutral' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | The color theme of the chip. |
| `size` | `'sm' \| 'md'` | `'md'` | The size of the chip. |
| `rounded` | `boolean` | `true` | When true, gives the chip fully rounded (pill) corners. |
| `selectable` | `boolean` | `false` | Enables click interactions, hover states, and selection binding. |
| `removable` | `boolean` | `false` | Shows a remove button at the end of the chip. |
| `checkIcon` | `string` | `'check'` | The Material Symbol icon name to display when selected. |
| `removeIcon` | `string` | `'close'` | The Material Symbol icon name to display for the remove button. |
| `selected` | `ModelSignal<boolean>` | `false` | Two-way bindable signal indicating selection state (requires `selectable` to be true). |

### Outputs

| Name | Type | Description |
|------|------|-------------|
| `removed` | `EventEmitter<void>` | Emitted when the remove button is clicked. |
| `chipSelection` | `EventEmitter<boolean>` | Emitted when a selectable chip is toggled. |


## Accessibility
- Selectable chips apply `role="checkbox"`, set `tabindex="0"`, and expose state via `aria-checked`.
- Selectable chips respond to both `Enter` and `Space` keys.
- Removable chips use a native `<button>` for the remove icon.
- Non-interactive chips act as a visual indicator and use `role="status"`.
