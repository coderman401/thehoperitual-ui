# The Hope Ritual UI components and forms

## Import examples

| Task | Import | Template |
| --- | --- | --- |
| Style a native action | `ButtonComponent` from `@thehoperitual/ui/button` | `<button kinButton type="button">Save</button>` |
| Render a Material Symbol | `IconComponent` from `@thehoperitual/ui/icon` | `<kin-icon>done</kin-icon>` |
| Add a labeled text field | `InputComponent`, `FormFieldComponent` from `@thehoperitual/ui/input` | `<kin-form-field label="Email"><kin-input type="email" /></kin-form-field>` |
| Add a multiline text field | `TextareaComponent` from `@thehoperitual/ui/textarea` | `<kin-form-field label="Message"><kin-textarea /></kin-form-field>` |
| Pick a number or a low and high range | `KinSliderComponent` from `@thehoperitual/ui/slider` | `<kin-slider aria-label="Volume" [(value)]="volume" />` |
| Add a boolean control | `CheckboxComponent` from `@thehoperitual/ui/checkbox` or `SwitchComponent` from `@thehoperitual/ui/switch` | `<kin-checkbox label="Email updates" />` or `<kin-switch label="Notifications" />` |
| Pick one or several from a short row | `ButtonToggleGroupComponent`, `ButtonToggleComponent` from `@thehoperitual/ui/button-toggle` | `<kin-button-toggle-group aria-label="Loan term" [(value)]="term"><kin-button-toggle value="10">10 yrs</kin-button-toggle></kin-button-toggle-group>`; add `multiple` for an array value |
| Pick one or more options | `KinSelectComponent`, `KinSelectOptionComponent` from `@thehoperitual/ui/select` | See the example below |
| Display a modal | `KinDialog` from `@thehoperitual/ui/dialog` | Inject the service, open a standalone dialog component, and observe `afterClosed()` |
| Add contextual help | `KinTooltipDirective` from `@thehoperitual/ui/tooltip` | `<button type="button" kinTooltip="Changes apply to all members">Apply</button>` |

Import `FormFieldComponent` for a text field, textarea, or Select wrapped in `kin-form-field`. Import `KinSelectOptionGroupComponent` for grouped options. Use `aria-label` for a standalone Select. Supply meaningful option labels and values.

Import `ReactiveFormsModule` and declare `readonly country = new FormControl("in", { nonNullable: true })` in the component. Import `FormControl` from `@angular/forms`.

```html
<kin-form-field label="Country">
  <kin-select [formControl]="country" searchable>
    <kin-select-option value="in" label="India">India</kin-select-option>
    <kin-select-option value="ca" label="Canada">Canada</kin-select-option>
  </kin-select>
</kin-form-field>
```

## Choose one form binding

| Application form | Standalone import | Example |
| --- | --- | --- |
| Reactive forms | `ReactiveFormsModule` from `@angular/forms` | `<kin-input label="Email" [formControl]="email" />` |
| Template-driven forms | `FormsModule` from `@angular/forms` | `<kin-input label="Email" [(ngModel)]="email" name="email" />` |
| Angular Signal Forms | `FormField` and `form` from `@angular/forms/signals` | With `profileForm = form(signal({ email: '' }))`, use `<kin-input label="Email" [formField]="profileForm.email" />` |
| Plain signal | `signal` from `@angular/core` | With `email = signal('')`, use `<kin-input label="Email" [(value)]="email" />` |

Checkbox and Switch expose `[(checked)]`. Slider takes a number, or a `[low, high]` pair with `range`. For Select with a plain signal, use a signal whose type includes `undefined` for the unset value, such as `signal<string | undefined>('in')`. For multiple selections, use `mode="multi"` and an array value. Use `formControlName` inside a reactive form group where appropriate.

For a dialog, initialize a class field with `private readonly dialog = inject(KinDialog)`. In the click handler, call `this.dialog.open(MyDialog, { ariaLabel: "Edit profile" })` or set `ariaLabelledBy` to the ID of a visible heading. If a tooltip explains an icon-only action, give the button its own `aria-label`. The icon and tooltip can then provide supporting context without serving as the button's primary name.
