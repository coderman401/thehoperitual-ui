# Checkbox (`@thehoperitual/ui/checkbox`)

An accessible, animated checkbox component with full `ControlValueAccessor` support, seamlessly integrating with template-driven and reactive forms.

## Import

```typescript
import { CheckboxComponent } from '@thehoperitual/ui/checkbox';

@Component({
  imports: [CheckboxComponent],
})
export class MyComponent {}
```

## Basic Usage

The checkbox can be used as a simple controlled component using the `checked` input/output.

```html
<!-- Uncontrolled / One-way -->
<kin-checkbox label="Subscribe to newsletter"></kin-checkbox>
<kin-checkbox [checked]="true" label="Pre-checked option"></kin-checkbox>

<!-- Two-way binding via model signal -->
<kin-checkbox [(checked)]="isSubscribed" label="Subscribe"></kin-checkbox>
```

## Forms Integration

The component fully implements the Angular `ControlValueAccessor` interface, meaning it works identically to a native `<input type="checkbox">` in both `FormsModule` and `ReactiveFormsModule`.

### Signal-Driven Forms (`@angular/forms/signals`)

The component is fully compatible with Signal-driven forms.

```typescript
import { form, FormField } from '@angular/forms/signals';

export class MyComponent {
  readonly toppingsFormModel = signal({
    pepperoni: false,
    extracheese: false,
    mushroom: false,
  });

  readonly toppingsForm = form(this.toppingsFormModel);
}
```

```html
<kin-checkbox [checked]="toppingsForm.value().pepperoni" label="Pepperoni"></kin-checkbox>
```

### Template-Driven Forms (`ngModel`)

```html
<kin-checkbox [(ngModel)]="agreedToTerms" name="terms" label="I agree to terms"></kin-checkbox>
```

### Reactive Forms (`FormControl`)

```typescript
import { FormControl } from '@angular/forms';

export class FormExample {
  agreed = new FormControl(false);
}
```

```html
<kin-checkbox [formControl]="agreed" label="I agree"></kin-checkbox>
```

## States & Properties

### Indeterminate State

The `indeterminate` state displays a dash instead of a checkmark. This is typically used for "select all" headers when only some children are selected. Clicking the checkbox automatically clears the indeterminate state.

```html
<kin-checkbox [indeterminate]="true" label="Select All (Partial)"></kin-checkbox>
```

### Disabled State

```html
<kin-checkbox [disabled]="true" label="Unavailable option"></kin-checkbox>
<kin-checkbox [disabled]="true" [checked]="true" label="Checked but disabled"></kin-checkbox>
```

## Styling

### Shapes

Use the `circular` input to make the checkbox fully rounded.

```html
<kin-checkbox [circular]="true" label="Circular checkbox"></kin-checkbox>
```

### Colors

Matches the The Hope Ritual UI semantic color palette. The color applies to the box and checkmark when selected or indeterminate.

```html
<kin-checkbox color="primary" label="Primary"></kin-checkbox>
<kin-checkbox color="success" label="Success"></kin-checkbox>
<kin-checkbox color="warning" label="Warning"></kin-checkbox>
<kin-checkbox color="danger" label="Danger"></kin-checkbox>
```

### Sizes

Available in three sizes: `sm`, `md` (default), and `lg`.

```html
<kin-checkbox size="sm" label="Small"></kin-checkbox>
<kin-checkbox size="md" label="Medium"></kin-checkbox>
<kin-checkbox size="lg" label="Large"></kin-checkbox>
```

### Label Position

You can place the label before or after the checkbox using `labelPosition`.

```html
<kin-checkbox labelPosition="end" label="Label after (default)"></kin-checkbox>
<kin-checkbox labelPosition="start" label="Label before"></kin-checkbox>
```

## API

### Inputs

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `checked` | `ModelSignal<boolean>` | `false` | Two-way bindable checked state. |
| `indeterminate` | `boolean` | `false` | Shows a dash instead of a checkmark. |
| `circular` | `boolean` | `false` | Applies fully rounded corners to the box. |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | Semantic color palette. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the checkbox. |
| `label` | `string` | `''` | Text displayed next to the checkbox. |
| `labelPosition` | `'start' \| 'end'` | `'end'` | Whether the label appears before or after the box. |
| `disabled` | `boolean` | `false` | Disables the checkbox interaction. |
| `required` | `boolean` | `false` | Marks the checkbox as required for form validation. |
| `name` | `string` | `''` | The `name` attribute forwarded to the native input. |

### Architecture

This component extends `KinFormControl<boolean>` from `@thehoperitual/ui/core` to provide a consistent control interface across all form elements in the library.


## Accessibility
- Uses a visually hidden native `<input type="checkbox">` so it is keyboard focusable by default.
- Indeterminate state sets `aria-checked="mixed"`.
- Uses an explicit `box-shadow` and `border-color` to provide high-contrast visibility on keyboard focus.
