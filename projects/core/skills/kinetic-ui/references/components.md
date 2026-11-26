# Kinetic UI components and forms

## Import examples

| Task | Import | Template |
| --- | --- | --- |
| Style a native action | `ButtonComponent` from `@kinetic-ui/core/button` | `<button kinButton type="button">Save</button>` |
| Render a Material Symbol | `IconComponent` from `@kinetic-ui/core/icon` | `<kin-icon>done</kin-icon>` |
| Add a labeled text field | `InputComponent`, `FormFieldComponent` from `@kinetic-ui/core/input` | `<kin-form-field label="Email"><kin-input type="email" /></kin-form-field>` |
| Add a multiline text field | `TextareaComponent` from `@kinetic-ui/core/textarea` | `<kin-form-field label="Message"><kin-textarea /></kin-form-field>` |
| Add a boolean control | `CheckboxComponent` from `@kinetic-ui/core/checkbox` or `SwitchComponent` from `@kinetic-ui/core/switch` | `<kin-checkbox label="Email updates" />` or `<kin-switch label="Notifications" />` |
| Pick one or more options | `KinSelectComponent`, `KinSelectOptionComponent` from `@kinetic-ui/core/select` | See the example below |
| Display a modal | `KinDialog` from `@kinetic-ui/core/dialog` | Inject the service, open a standalone dialog component, and observe `afterClosed()` |
| Add contextual help | `KinTooltipDirective` from `@kinetic-ui/core/tooltip` | `<button type="button" kinTooltip="Changes apply to all members">Apply</button>` |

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

Checkbox and Switch expose `[(checked)]`. For Select with a plain signal, use a signal whose type includes `undefined` for the unset value, such as `signal<string | undefined>('in')`. For multiple selections, use `mode="multi"` and an array value. Use `formControlName` inside a reactive form group where appropriate.

For a dialog, initialize a class field with `private readonly dialog = inject(KinDialog)`. In the click handler, call `this.dialog.open(MyDialog, { ariaLabel: "Edit profile" })` or set `ariaLabelledBy` to the ID of a visible heading. If a tooltip explains an icon-only action, give the button its own `aria-label`. The icon and tooltip can then provide supporting context without serving as the button's primary name.
