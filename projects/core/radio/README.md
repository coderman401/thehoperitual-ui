# Radio

An accessible, animated radio button group component that perfectly integrates with modern Angular forms.

## Usage

```typescript
import { RadioGroupComponent, RadioButtonComponent } from '@thehoperitual/ui/radio';

@Component({
  imports: [RadioGroupComponent, RadioButtonComponent],
  template: `
    <kin-radio-group [(value)]="selectedOption">
      <kin-radio value="apple" label="Apple"></kin-radio>
      <kin-radio value="banana" label="Banana"></kin-radio>
      <kin-radio value="orange" label="Orange"></kin-radio>
    </kin-radio-group>
  `
})
export class MyComponent {
  selectedOption = signal('apple');
}
```

## Accessibility
- Employs a visually hidden native `<input type="radio">` allowing robust native keyboard arrow-key navigation.
- Focus visibility achieved strictly through contrasting `border-color` and `box-shadow`.
