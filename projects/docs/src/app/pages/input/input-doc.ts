import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { InputComponent, FormFieldComponent, KinPrefix, KinSuffix, KinInputError, KinInputHint } from '@thehoperitual/ui/input';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DocPageComponent } from '../../layout/doc-page';
import { JsonPipe } from '@angular/common';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, DocCssTokenTableComponent, DocPageComponent,
    InputComponent,
    FormFieldComponent,
    KinPrefix,
    KinSuffix,
    KinInputError,
    KinInputHint,
    ReactiveFormsModule,
    FormsModule,
    JsonPipe,
    ApiTableComponent,
    CodeBlockComponent,
    FormField,
    ButtonComponent,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent
  , ImportBlockComponent],
  templateUrl: './input-doc.html',
})
export class InputDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-input-border-radius',         fallback: 'var(--radius-base)',                description: 'Border radius of the input field.' },
    { name: '--kin-input-border-width',          fallback: 'var(--kin-border-width)',                           description: 'Border width of the input field.' },
    { name: '--kin-input-border-color',          fallback: 'var(--kin-color-outline)',         description: 'Border color in the default state.' },
    { name: '--kin-input-border-color-focus',    fallback: 'var(--kin-color-primary-border)',         description: 'Border color in the focused state.' },
    { name: '--kin-input-border-color-error',    fallback: 'var(--kin-color-danger-border)',          description: 'Border color in the error state.' },
    { name: '--kin-input-background',            fallback: 'var(--kin-color-surface)',                      description: 'Background of the input field.' },
    { name: '--kin-input-background-disabled',   fallback: 'var(--kin-color-surface-muted)', description: 'Background in the disabled state.' },
    { name: '--kin-input-color',                 fallback: 'var(--kin-color-on-surface)',      description: 'Text color of the input.' },
    { name: '--kin-input-color-placeholder',     fallback: 'var(--kin-color-on-surface-variant)',         description: 'Placeholder text color.' },
    { name: '--kin-input-color-label',           fallback: 'var(--kin-color-on-surface)',      description: 'Label text color.' },
    { name: '--kin-input-color-hint',            fallback: 'var(--kin-color-on-surface-variant)',description: 'Hint text color.' },
    { name: '--kin-input-color-error',           fallback: 'var(--kin-color-danger-text)',          description: 'Error message text color.' },
    { name: '--kin-input-focus-ring-color',      fallback: 'var(--kin-color-primary-ring)',         description: 'Focus ring glow color.' },
    { name: '--kin-input-focus-ring-width',      fallback: '3px',                              description: 'Spread of the focus ring.' },
    { name: '--kin-input-caret-color',           fallback: 'var(--kin-color-primary-text)',         description: 'Cursor caret color.' },
    { name: '--kin-input-prefix-suffix-color',   fallback: 'var(--kin-color-on-surface-variant)',description: 'Color of prefix/suffix icons or text.' },
  ];
  // Signal Form binding example
  readonly signalValue = signal('Initial signal value');
  readonly signalFormModel = signal({ username: '' });
  readonly signalForm = form(this.signalFormModel);

  // Reactive Form example
  readonly reactiveForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  });
  showPassword = false;
  // Template driven example
  templateDrivenValue = '';

  get emailControl() {
    return this.reactiveForm.get('email');
  }

  get passwordControl() {
    return this.reactiveForm.get('password');
  }

  clearValue(): void {
    this.signalValue.set('');
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // --- API Tables ---
  inputApi: ApiProperty[] = [
    { name: 'label', type: 'string', default: "''", description: 'Accessible label text used for ARIA and placeholders if no placeholder is provided.' },
    { name: 'placeholder', type: 'string', default: "''", description: 'Placeholder text shown when empty.' },
    { name: 'type', type: 'InputType', default: "'text'", description: 'HTML input type (text, email, password, etc.).' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls the font size and padding. Medium is 54px tall with 17px text.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the input.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Makes the input read-only.' },
    { name: 'value', type: 'ModelSignal<string>', default: "''", description: 'Two-way bindable value.' },
  ];

  formFieldApi: ApiProperty[] = [
    { name: 'label', type: 'string', default: "''", description: 'Floating/top label for the entire form field.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls the overall sizing of icons, labels, and padding.' },
  ];

  directiveApi: ApiProperty[] = [
    { name: '[kinPrefix]', type: 'Directive', default: '-', description: 'Projects content (like an icon) before the input inside the container.' },
    { name: '[kinSuffix]', type: 'Directive', default: '-', description: 'Projects content (like an icon or button) after the input inside the container.' },
    { name: '[kinInputHint]', type: 'Directive', default: '-', description: 'Projects descriptive hint text below the input field.' },
    { name: '[kinInputError]', type: 'Directive', default: '-', description: 'Projects validation error text below the input field and automatically triggers the invalid state styling and ARIA attributes.' },
  ];

  // --- Code Snippets ---
  sizesCode = `<kin-form-field label="Small">
  <kin-input size="sm" placeholder="Your nickname" />
</kin-form-field>

<kin-form-field label="Medium">
  <kin-input size="md" placeholder="Your nickname" />
</kin-form-field>

<kin-form-field label="Large" size="lg">
  <kin-input size="lg" placeholder="Your nickname" />
</kin-form-field>`;

  formFieldCode = `<kin-form-field label="Search">
  <kin-icon kinPrefix>search</kin-icon>
  <kin-input placeholder="Search..." [(value)]="searchValue" />
  <kin-icon kinSuffix>close</kin-icon>
  <span kinInputHint>Find your items</span>
</kin-form-field>`;

  reactiveCode = `readonly reactiveForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(8)])
});

<form [formGroup]="reactiveForm">
  <kin-form-field label="Email">
    <kin-icon kinPrefix>mail</kin-icon>
    <kin-input placeholder="you@example.com" type="email" formControlName="email" />
    @if (emailControl?.invalid && emailControl?.touched) {
      <span kinInputError>Please enter a valid email</span>
    }
  </kin-form-field>
</form>`;

  templateDrivenCode = `templateDrivenValue = '';

<kin-form-field label="Template Driven Input">
  <kin-input [(ngModel)]="templateDrivenValue" placeholder="Type here..." />
  <span kinInputHint>Bound with ngModel</span>
</kin-form-field>`;

  signalCode = `import { form, FormField } from '@angular/forms/signals';

readonly signalFormModel = signal({ username: '' });
readonly signalForm = form(this.signalFormModel);

<kin-form-field label="Signal Bound Input">
  <kin-input [formField]="signalForm.username" placeholder="Type here..." />
</kin-form-field>`;

  stylingCode = `/* Custom branded input */
.my-input {
  --kin-input-border-radius:      var(--radius-md);
  --kin-input-border-color-focus: var(--kin-color-secondary);
  --kin-input-focus-ring-color:   var(--kin-color-secondary);
  --kin-input-caret-color:        var(--kin-color-secondary);
}`;
}
