import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { RadioGroupComponent, RadioButtonComponent } from '@thehoperitual/ui/radio';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { JsonPipe } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    RadioGroupComponent,
    RadioButtonComponent,
    FormsModule,
    ReactiveFormsModule,
    JsonPipe,
    FormField,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent
  , ImportBlockComponent],
  templateUrl: './radio-doc.html',
})
export class RadioDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-radio-border-width',            fallback: 'var(--kin-border-width)',                          description: 'Border width of the radio outer ring.' },
    { name: '--kin-radio-border-color',            fallback: 'var(--kin-color-outline)',      description: 'Border color in the unchecked state.' },
    { name: '--kin-radio-border-color-hover',      fallback: 'var(--kin-color-primary-border)',      description: 'Border color on hover.' },
    { name: '--kin-radio-border-color-checked',    fallback: 'var(--kin-color-primary-border)',      description: 'Border color in the checked state.' },
    { name: '--kin-radio-background',              fallback: 'var(--kin-color-surface)',                   description: 'Background of the radio outer ring.' },
    { name: '--kin-radio-dot-color',               fallback: 'var(--kin-color-primary)',      description: 'Color of the inner selection dot.' },
    { name: '--kin-radio-focus-ring-color',        fallback: 'var(--kin-color-primary-ring)',      description: 'Focus ring color.' },
    { name: '--kin-radio-label-color',             fallback: 'var(--kin-color-on-surface)',   description: 'Label text color.' },
  ];
  // Live demos
  readonly selectedColor = signal('primary');
  readonly selectedDirection = signal('horizontal');
  readonly formCtrl = new FormControl('apple');

  // Simulated Signal Form for live demo
  readonly pizzaFormModel = signal({
    crust: 'thin',
  });
  readonly pizzaForm = form(this.pizzaFormModel);

  updateCrust(val: string) {
    this.pizzaFormModel.update(m => ({ ...m, crust: val }));
  }

  groupInputs: ApiProperty[] = [
    {
      name: 'value',
      type: 'ModelSignal<any>',
      default: 'null',
      description: 'Two-way bindable selected value. Also works perfectly with ngModel and FormControl.',
    },
    {
      name: 'name',
      type: 'string',
      default: 'auto-generated',
      description: 'HTML name attribute automatically forwarded to all child radio buttons for native grouping.',
    },
    {
      name: 'direction',
      type: "'horizontal' | 'vertical'",
      default: "'vertical'",
      description: 'Layout direction of the radio group.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
      description: 'Semantic color applied to all child radio buttons.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls the dimensions of all child radio buttons.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all radio buttons in the group.',
    }
  ];

  radioInputs: ApiProperty[] = [
    {
      name: 'value',
      type: 'any',
      default: 'undefined',
      description: '(Required) The value assigned to this radio button when selected.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Accessible label text. Alternatively, project content via <ng-content>.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables this specific radio button.',
    },
    {
      name: 'inputId',
      type: 'string',
      default: 'auto-generated',
      description: 'Specific ID for the native hidden input.',
    }
  ];

  basicCode = `<!-- Two-way signal binding via model() -->
<kin-radio-group [(value)]="selectedOption">
  <kin-radio value="apple" label="Apple"></kin-radio>
  <kin-radio value="banana" label="Banana"></kin-radio>
  <kin-radio value="orange" label="Orange"></kin-radio>
  <kin-radio value="disabled" label="Disabled" [disabled]="true"></kin-radio>
</kin-radio-group>`;

  colorsCode = `<kin-radio-group color="primary" value="opt1">
  <kin-radio value="opt1" label="Primary"></kin-radio>
</kin-radio-group>

<kin-radio-group color="secondary" value="opt1">
  <kin-radio value="opt1" label="Secondary"></kin-radio>
</kin-radio-group>

<kin-radio-group color="success" value="opt1">
  <kin-radio value="opt1" label="Success"></kin-radio>
</kin-radio-group>`;

  directionCode = `<kin-radio-group direction="horizontal" value="yes">
  <kin-radio value="yes" label="Yes"></kin-radio>
  <kin-radio value="no" label="No"></kin-radio>
  <kin-radio value="maybe" label="Maybe"></kin-radio>
</kin-radio-group>`;

  sizesCode = `<kin-radio-group size="sm" value="opt">
  <kin-radio value="opt" label="Small"></kin-radio>
</kin-radio-group>

<kin-radio-group size="md" value="opt">
  <kin-radio value="opt" label="Medium (default)"></kin-radio>
</kin-radio-group>

<kin-radio-group size="lg" value="opt">
  <kin-radio value="opt" label="Large"></kin-radio>
</kin-radio-group>`;

  labelPosCode = `<!-- Label after box (default) -->
<kin-radio-group labelPosition="after" value="opt">
  <kin-radio value="opt" label="Label After"></kin-radio>
</kin-radio-group>

<!-- Label before box -->
<kin-radio-group labelPosition="before" value="opt">
  <kin-radio value="opt" label="Label Before"></kin-radio>
</kin-radio-group>`;

  reactiveCode = `<!-- Reactive: FormControl -->
import { FormControl } from '@angular/forms';

readonly fruitControl = new FormControl('apple');

<kin-radio-group [formControl]="fruitControl">
  <kin-radio value="apple" label="Apple"></kin-radio>
  <kin-radio value="banana" label="Banana"></kin-radio>
</kin-radio-group>`;

  signalCode = `<!-- Signal-driven forms -->
import { form, FormField } from '@angular/forms/signals';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

readonly pizzaFormModel = signal({
  crust: 'thin'
});
readonly pizzaForm = form(this.pizzaFormModel);

<!-- Template binding -->
<h3>Select your crust:</h3>
<kin-radio-group [formField]="pizzaForm.crust">
  <kin-radio value="thin" label="Thin Crust"></kin-radio>
  <kin-radio value="stuffed" label="Stuffed Crust"></kin-radio>
  <kin-radio value="deep" label="Deep Dish"></kin-radio>
</kin-radio-group>

<h3>You chose:</h3>
<p>{{pizzaForm().value() | json}}</p>`;

  stylingCode = `/* Custom success radio */
.my-radio {
  --kin-radio-border-color-checked: var(--kin-color-success);
  --kin-radio-dot-color:            var(--kin-color-success);
  --kin-radio-focus-ring-color:     var(--kin-color-success);
}`;
}
