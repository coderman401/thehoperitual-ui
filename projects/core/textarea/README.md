# Textarea

A multi-line text input component that shares the same design language as `kin-input`.

## Usage

```typescript
import { TextareaComponent } from '@kinetic-ui/core/textarea';

@Component({
  imports: [TextareaComponent],
  template: `
    <kin-textarea
      label="Description"
      placeholder="Enter description..."
      [(value)]="description"
      [rows]="4"
      resize="auto"
    />
  `
})
export class MyComponent {
  description = signal('');
}
```

## With Input Group

```typescript
import { InputGroupComponent, KinPrefix } from '@kinetic-ui/core/input';
import { TextareaComponent } from '@kinetic-ui/core/textarea';

@Component({
  imports: [InputGroupComponent, TextareaComponent, KinPrefix],
  template: `
    <kin-input-group label="Message">
      <span kinPrefix class="material-symbols-rounded">edit_note</span>
      <kin-textarea placeholder="Type your message..." [(value)]="message" />
    </kin-input-group>
  `
})
export class MyComponent {
  message = signal('');
}
```

## Props

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `label` | `string` | `''` | Label text (used for aria-label) |
| `placeholder` | `string` | `''` | Placeholder text |
| `hint` | `string` | `''` | Helper text shown below |
| `error` | `string` | `''` | Error message (triggers error state) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size variant |
| `rows` | `number` | `3` | Number of visible rows |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both' \| 'auto'` | `'vertical'` | Resize behavior |
| `maxLength` | `number \| null` | `null` | Max character count |
| `disabled` | `boolean` | `false` | Disabled state |
| `readonly` | `boolean` | `false` | Read-only state |
| `[(value)]` | `string` | `''` | Two-way value binding |

## A11y

- Native `<textarea>` element for full screen-reader support
- `aria-label` from label input
- `aria-describedby` linking to hint text
- `aria-invalid` set when error is present
- Character counter uses `aria-live="polite"`
