# Button (`@thehoperitual/ui/button`)

A versatile, accessible button component supporting multiple variants, colors, sizes, and states.

## Variants

- `raised` (default)
- `filled`
- `outlined`
- `flat`
- `gradient`
- `link`
- `surface`
- `icon`

## Colors

- `primary` (default)
- `secondary`
- `success`
- `warning`
- `danger`
- `none`

## Sizes

- `sm`
- `md` (default)
- `lg`

## API

| Input         | Type                                                                                           | Default     | Description                                                     |
| ------------- | ---------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| `variant`     | `'raised' \| 'filled' \| 'outlined' \| 'flat' \| 'gradient' \| 'link' \| 'surface' \| 'icon'`  | `'raised'`  | The visual style variant.                                       |
| `color`       | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger' \| 'none'`                     | `'primary'` | The semantic color palette.                                     |
| `size`        | `'sm' \| 'md' \| 'lg'`                                                                         | `'md'`      | The size of the button.                                         |
| `disabled`    | `boolean`                                                                                      | `false`     | Whether the button is disabled.                                 |
| `loading`     | `boolean`                                                                                      | `false`     | Whether the button is in a loading state. Disables interaction. |
| `fullWidth`   | `boolean`                                                                                      | `false`     | Spans the button to 100% of its container width.                |
| `roundCorner` | `boolean`                                                                                      | `false`     | Applies fully rounded corners (pill shape).                     |
| `readonly`    | `boolean`                                                                                      | `false`     | Disables hover and active visual states.                        |

## Slots

- `<ng-content>`: The default slot for text.
- `<ng-content select="[btn-icon-left]">`: Slot for left-aligned icon.
- `<ng-content select="[btn-icon-right]">`: Slot for right-aligned icon.


## Accessibility
- The `kinButton` selector binds directly to native `<button>` and `<a>` elements. So keyboard focusable by default.
- Loading state sets `aria-busy="true"` and disables interaction.
- Disabled state applies native `disabled` attribute and automatically sets `aria-disabled="true"`.
