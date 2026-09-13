import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { InputComponent, FormFieldComponent, KinPrefix, KinSuffix, KinInputError, KinInputHint } from '@kinetic-ui/core/input';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DocPageComponent } from '../../layout/doc-page';
import { JsonPipe } from '@angular/common';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Component({
  selector: 'doc-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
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
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls the font size and padding.' },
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
  formFieldCode = `<kin-form-field label="Search">
  <span kinPrefix class="material-symbols-rounded">search</span>
  <kin-input placeholder="Search..." [(value)]="searchValue" />
  <span kinSuffix class="material-symbols-rounded">close</span>
  <span kinInputHint>Find your items</span>
</kin-form-field>`;

  reactiveCode = `readonly reactiveForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(8)])
});

<form [formGroup]="reactiveForm">
  <kin-form-field label="Email">
    <span kinPrefix class="material-symbols-rounded">mail</span>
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
}
