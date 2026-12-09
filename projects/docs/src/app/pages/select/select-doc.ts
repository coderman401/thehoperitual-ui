import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';
import { JsonPipe } from '@angular/common';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { KinSelectComponent, KinSelectOptionComponent, KinSelectOptionGroupComponent } from '@thehoperitual/ui/select';
import { FormFieldComponent } from '@thehoperitual/ui/input';
import { FormsModule } from '@angular/forms';
import { BindingCodeComponent, BindingSnippets } from '../../shared/binding-code/binding-code';
import { KinPrefix } from '@thehoperitual/ui/input';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    DocPageComponent, KinTabsComponent, KinTabListComponent, KinTabComponent,
    KinTabPanelComponent, CodeBlockComponent, ApiTableComponent, ImportBlockComponent,
    DocCssTokenTableComponent, KinSelectComponent, KinSelectOptionComponent, KinSelectOptionGroupComponent,
    FormFieldComponent, FormsModule, KinPrefix, JsonPipe, BindingCodeComponent
  ],
  templateUrl: './select-doc.html',
})
export class SelectDocComponent {
  activeTab = signal('overview');

  singleValue = signal<string>('pizza');
  multiValue = signal<string[]>([]);
  fullWidthValue = signal<string>('pizza');
  sizeValue = signal<string>('pizza');

  selectInputs: ApiProperty[] = [
    {
      name: 'mode',
      type: "'single' | 'multi'",
      default: "'single'",
      description: 'Whether the user can select one or multiple options.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls the trigger height and text size. Matches the same size on Input.',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Select an option'",
      description: 'Text shown when no option is selected.',
    },
    {
      name: 'searchable',
      type: 'boolean',
      default: 'false',
      description: 'Shows a search input that filters options by label.',
    },
    {
      name: 'panelFullWidth',
      type: 'boolean',
      default: 'false',
      description: 'Stretches the options panel to the full width of the select trigger.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the select control.',
    }
  ];

  optionInputs: ApiProperty[] = [
    {
      name: 'value',
      type: 'unknown',
      default: 'undefined',
      description: 'The value associated with the option.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Optional label to display in the select trigger when this option is selected. If not provided, the value is used.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the option.',
    }
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-select-background', fallback: 'var(--kin-color-surface)', description: 'Background of the select trigger.' },
    { name: '--kin-select-border-color', fallback: 'var(--kin-color-outline)', description: 'Border color when used standalone.' },
    { name: '--kin-select-border-radius', description: 'Border radius of the select trigger.' },
    { name: '--kin-select-color', description: 'Text color of the select trigger and value.' },
    { name: '--kin-select-focus-ring-color', description: 'Focus ring color.' },
    { name: '--kin-select-panel-background', fallback: 'var(--kin-color-surface-container)', description: 'Background of the dropdown panel.' },
    { name: '--kin-select-panel-border-radius', description: 'Border radius of the dropdown panel.' },
    { name: '--kin-select-option-hover-background', fallback: 'var(--kin-color-surface-hover)', description: 'Option hover background.' },
    { name: '--kin-select-option-selected-background', fallback: 'var(--kin-color-primary-subtle)', description: 'Option selected background.' },
    { name: '--kin-select-option-check-color', fallback: 'var(--kin-color-primary-text)', description: 'Color of the check mark on the selected option.' },
    { name: '--kin-select-count-background', fallback: 'var(--kin-color-primary-container)', description: 'Background of the "+N" count when several options are selected.' },
    { name: '--kin-select-count-color', fallback: 'var(--kin-color-primary-contrast)', description: 'Text color of the "+N" count.' },
    { name: '--kin-select-placeholder-color', fallback: 'var(--kin-input-color-placeholder)', description: 'Placeholder text color.' },
  ];

  bindingSnippets: BindingSnippets = {
    templateDriven: `// imports: [FormsModule, KinSelectComponent, KinSelectOptionComponent]
food = signal('pizza');

<kin-select [(ngModel)]="food">
  <kin-select-option value="pizza" label="Pizza">Pizza</kin-select-option>
  <kin-select-option value="taco" label="Taco">Taco</kin-select-option>
</kin-select>`,
    reactive: `// imports: [ReactiveFormsModule, KinSelectComponent, KinSelectOptionComponent]
readonly food = new FormControl('pizza');

<kin-select [formControl]="food">
  <kin-select-option value="pizza" label="Pizza">Pizza</kin-select-option>
  <kin-select-option value="taco" label="Taco">Taco</kin-select-option>
</kin-select>`,
    signalForms: `// imports: [FormField, KinSelectComponent, KinSelectOptionComponent]
import { form, FormField } from '@angular/forms/signals';

readonly orderModel = signal({ food: 'pizza' });
readonly orderForm = form(this.orderModel);

<kin-select [formField]="orderForm.food">
  <kin-select-option value="pizza" label="Pizza">Pizza</kin-select-option>
  <kin-select-option value="taco" label="Taco">Taco</kin-select-option>
</kin-select>`,
    signalModel: `// imports: [KinSelectComponent, KinSelectOptionComponent]
food = signal<string | undefined>('pizza');

<kin-select aria-label="Favorite food" [(value)]="food">
  <kin-select-option value="pizza" label="Pizza">Pizza</kin-select-option>
  <kin-select-option value="taco" label="Taco">Taco</kin-select-option>
</kin-select>`,
  };

  sizesCode = `<kin-form-field label="Small">
  <kin-select size="sm" [(ngModel)]="food">…</kin-select>
</kin-form-field>

<kin-form-field label="Medium">
  <kin-select size="md" [(ngModel)]="food">…</kin-select>
</kin-form-field>

<kin-form-field label="Large" size="lg">
  <kin-select size="lg" [(ngModel)]="food">…</kin-select>
</kin-form-field>`;

  fullWidthCode = `<kin-form-field label="Favorite Food">
  <kin-select [(ngModel)]="food" [panelFullWidth]="true">
    <kin-select-option value="pizza" label="Pizza">Pizza</kin-select-option>
    <kin-select-option value="burger" label="Burger">Burger</kin-select-option>
  </kin-select>
</kin-form-field>`;

  basicCode = `<kin-form-field label="Favorite Food">
  <kin-select [(ngModel)]="singleValue">
    <kin-select-option value="pizza" label="Pizza">
      🍕 Pizza
    </kin-select-option>
    <kin-select-option value="burger" label="Burger">
      🍔 Burger
    </kin-select-option>
    <kin-select-option value="taco" label="Taco">
      🌮 Taco
    </kin-select-option>
  </kin-select>
</kin-form-field>`;

  multiCode = `<kin-form-field label="Toppings">
  <kin-icon kinPrefix>restaurant_menu</kin-icon>
  <kin-select mode="multi" [(ngModel)]="multiValue" searchable="true">
    <kin-select-option-group label="Meats">
      <kin-select-option value="pepperoni" label="Pepperoni">Pepperoni</kin-select-option>
      <kin-select-option value="sausage" label="Sausage">Sausage</kin-select-option>
    </kin-select-option-group>
    <kin-select-option-group label="Veggies">
      <kin-select-option value="mushrooms" label="Mushrooms">Mushrooms</kin-select-option>
      <kin-select-option value="onions" label="Onions">Onions</kin-select-option>
    </kin-select-option-group>
  </kin-select>
</kin-form-field>`;
}
