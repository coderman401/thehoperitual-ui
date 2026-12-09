import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { ButtonToggleComponent, ButtonToggleGroupComponent } from '@thehoperitual/ui/button-toggle';
import { IconComponent } from '@thehoperitual/ui/icon';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { BindingCodeComponent, BindingSnippets } from '../../shared/binding-code/binding-code';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-button-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    BindingCodeComponent,
    DocCssTokenTableComponent,
    ButtonToggleGroupComponent,
    ButtonToggleComponent,
    IconComponent,
    FormField,
    JsonPipe,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './button-toggle-doc.html',
})
export class ButtonToggleDocComponent {
  readonly activeTab = signal('overview');

  // Live demos
  readonly term = signal<unknown>('30');
  readonly channels = signal<unknown>(['email']);
  readonly view = signal<unknown>('list');
  readonly formats = signal<unknown>(['bold']);
  readonly settingsModel = signal({ plan: 'monthly' });
  readonly settingsForm = form(this.settingsModel);

  inputs: ApiProperty[] = [
    { name: 'value', type: 'ModelSignal<unknown>', default: 'null', description: 'The selected value, or an array of values with multiple. Works with [(value)].' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Allows any number of toggles to be on. The value becomes an array.' },
    { name: 'variant', type: "'outlined' | 'elevated'", default: "'outlined'", description: 'Outlined is flat. Elevated adds a solid bottom edge, like an elevated Card.' },
    { name: 'color', type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'", default: "'primary'", description: 'Colour of the selected toggle.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height and text size.' },
    { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Fills the container and gives every toggle the same width.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables every toggle. Also set by reactive forms.' },
    { name: 'name', type: 'string', default: 'generated', description: 'Shared name of the native inputs, so the group submits with a form.' },
  ];

  toggleInputs: ApiProperty[] = [
    { name: 'value', type: 'unknown', default: 'required', description: 'What the group value holds when this toggle is on.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables this toggle only.' },
    { name: 'ariaLabel', type: 'string', default: 'undefined', description: 'Accessible name. Required when the content is only an icon.' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-button-toggle-border-radius', fallback: 'var(--radius-base)', description: 'Corner radius of the group.' },
    { name: '--kin-button-toggle-border-radius-sm', fallback: 'var(--radius-inner)', description: 'Corner radius of the small size.' },
    { name: '--kin-button-toggle-border-width', fallback: 'var(--kin-border-width)', description: 'Outline and divider width.' },
    { name: '--kin-button-toggle-border-color', fallback: 'var(--kin-color-outline)', description: 'Outline colour of the group.' },
    { name: '--kin-button-toggle-edge-width', fallback: 'var(--kin-edge)', description: 'Bottom edge of the elevated variant.' },
    { name: '--kin-button-toggle-divider-color', fallback: 'var(--kin-color-outline-variant)', description: 'Line between toggles.' },
    { name: '--kin-button-toggle-background', fallback: 'var(--kin-color-surface)', description: 'Background of an unselected toggle.' },
    { name: '--kin-button-toggle-background-hover', fallback: 'var(--kin-color-surface-hover)', description: 'Background of an unselected toggle on hover.' },
    { name: '--kin-button-toggle-background-selected', fallback: 'var(--kin-color-primary-container)', description: 'Background of a selected toggle.' },
    { name: '--kin-button-toggle-color', fallback: 'var(--kin-color-on-surface)', description: 'Text colour of an unselected toggle.' },
    { name: '--kin-button-toggle-color-selected', fallback: 'var(--kin-color-primary-contrast)', description: 'Text colour of a selected toggle.' },
    { name: '--kin-button-toggle-indicator-color', fallback: 'var(--kin-color-primary-border)', description: 'Bar along the bottom of a selected toggle.' },
    { name: '--kin-button-toggle-indicator-height', fallback: 'var(--kin-edge)', description: 'Thickness of that bar.' },
    { name: '--kin-button-toggle-font-weight', fallback: 'var(--font-weight-bold)', description: 'Label weight.' },
    { name: '--kin-button-toggle-padding-sm', fallback: 'var(--space-1) var(--space-3)', description: 'Padding of the small size.' },
    { name: '--kin-button-toggle-padding-md', fallback: 'var(--space-2) var(--space-4)', description: 'Padding of the medium size.' },
    { name: '--kin-button-toggle-padding-lg', fallback: 'var(--space-3) var(--space-5)', description: 'Padding of the large size.' },
    { name: '--kin-button-toggle-gap', fallback: 'var(--space-2)', description: 'Space between an icon and its label.' },
    { name: '--kin-button-toggle-focus-ring-color', fallback: 'var(--kin-color-primary-ring)', description: 'Focus ring colour.' },
  ];

  basicCode = `<kin-button-toggle-group aria-label="Loan term" [(value)]="term">
  <kin-button-toggle value="10">10 yrs</kin-button-toggle>
  <kin-button-toggle value="15">15 yrs</kin-button-toggle>
  <kin-button-toggle value="20">20 yrs</kin-button-toggle>
  <kin-button-toggle value="30">30 yrs</kin-button-toggle>
</kin-button-toggle-group>`;

  multipleCode = `<!-- The value is an array: ['email'] -->
<kin-button-toggle-group multiple aria-label="Notify me by" [(value)]="channels">
  <kin-button-toggle value="email">Email</kin-button-toggle>
  <kin-button-toggle value="sms">Text message</kin-button-toggle>
  <kin-button-toggle value="push">App alert</kin-button-toggle>
</kin-button-toggle-group>`;

  variantsCode = `<kin-button-toggle-group variant="outlined" aria-label="Loan term" [(value)]="term">
  ...
</kin-button-toggle-group>

<kin-button-toggle-group variant="elevated" aria-label="Loan term" [(value)]="term">
  ...
</kin-button-toggle-group>`;

  colorsCode = `<kin-button-toggle-group color="primary" value="a" aria-label="Primary">...</kin-button-toggle-group>
<kin-button-toggle-group color="secondary" value="a" aria-label="Secondary">...</kin-button-toggle-group>
<kin-button-toggle-group color="success" value="a" aria-label="Success">...</kin-button-toggle-group>
<kin-button-toggle-group color="warning" value="a" aria-label="Warning">...</kin-button-toggle-group>
<kin-button-toggle-group color="danger" value="a" aria-label="Danger">...</kin-button-toggle-group>`;

  sizesCode = `<kin-button-toggle-group size="sm" aria-label="Small" [(value)]="term">...</kin-button-toggle-group>
<kin-button-toggle-group size="md" aria-label="Medium" [(value)]="term">...</kin-button-toggle-group>
<kin-button-toggle-group size="lg" aria-label="Large" [(value)]="term">...</kin-button-toggle-group>`;

  iconsCode = `<!-- Icon and label -->
<kin-button-toggle-group aria-label="Show lessons as" [(value)]="view">
  <kin-button-toggle value="list"><kin-icon>view_list</kin-icon> List</kin-button-toggle>
  <kin-button-toggle value="grid"><kin-icon>grid_view</kin-icon> Grid</kin-button-toggle>
</kin-button-toggle-group>

<!-- Icon only: ariaLabel names each toggle -->
<kin-button-toggle-group multiple aria-label="Text style" [(value)]="formats">
  <kin-button-toggle value="bold" ariaLabel="Bold"><kin-icon>format_bold</kin-icon></kin-button-toggle>
  <kin-button-toggle value="italic" ariaLabel="Italic"><kin-icon>format_italic</kin-icon></kin-button-toggle>
  <kin-button-toggle value="underline" ariaLabel="Underline"><kin-icon>format_underlined</kin-icon></kin-button-toggle>
</kin-button-toggle-group>`;

  fullWidthCode = `<kin-button-toggle-group fullWidth aria-label="Loan term" [(value)]="term">
  <kin-button-toggle value="10">10 yrs</kin-button-toggle>
  <kin-button-toggle value="15">15 yrs</kin-button-toggle>
  <kin-button-toggle value="20">20 yrs</kin-button-toggle>
  <kin-button-toggle value="30">30 yrs</kin-button-toggle>
</kin-button-toggle-group>`;

  disabledCode = `<!-- The whole group -->
<kin-button-toggle-group disabled value="10" aria-label="Loan term">...</kin-button-toggle-group>

<!-- One toggle -->
<kin-button-toggle-group value="10" aria-label="Loan term">
  <kin-button-toggle value="10">10 yrs</kin-button-toggle>
  <kin-button-toggle value="30" disabled>30 yrs</kin-button-toggle>
</kin-button-toggle-group>`;

  bindingSnippets: BindingSnippets = {
    templateDriven: `// imports: [FormsModule, ButtonToggleGroupComponent, ButtonToggleComponent]
readonly plan = signal('weekly');

<kin-button-toggle-group aria-label="Billing" [(ngModel)]="plan">
  <kin-button-toggle value="weekly">Weekly</kin-button-toggle>
  <kin-button-toggle value="monthly">Monthly</kin-button-toggle>
</kin-button-toggle-group>`,
    reactive: `// imports: [ReactiveFormsModule, ButtonToggleGroupComponent, ButtonToggleComponent]
readonly plan = new FormControl('weekly');

<kin-button-toggle-group aria-label="Billing" [formControl]="plan">
  <kin-button-toggle value="weekly">Weekly</kin-button-toggle>
  <kin-button-toggle value="monthly">Monthly</kin-button-toggle>
</kin-button-toggle-group>`,
    signalForms: `// imports: [FormField, ButtonToggleGroupComponent, ButtonToggleComponent]
import { form, FormField } from '@angular/forms/signals';

readonly settingsModel = signal({ plan: 'monthly' });
readonly settingsForm = form(this.settingsModel);

<kin-button-toggle-group aria-label="Billing" [formField]="settingsForm.plan">
  <kin-button-toggle value="weekly">Weekly</kin-button-toggle>
  <kin-button-toggle value="monthly">Monthly</kin-button-toggle>
</kin-button-toggle-group>`,
    signalModel: `// imports: [ButtonToggleGroupComponent, ButtonToggleComponent]
readonly plan = signal<unknown>('weekly');

<kin-button-toggle-group aria-label="Billing" [(value)]="plan">
  <kin-button-toggle value="weekly">Weekly</kin-button-toggle>
  <kin-button-toggle value="monthly">Monthly</kin-button-toggle>
</kin-button-toggle-group>`,
  };

  stylingCode = `/* A wider, rounder group with a custom selected colour */
.term-picker {
  --kin-button-toggle-border-radius: var(--radius-full);
  --kin-button-toggle-background-selected: var(--kin-color-tertiary-container);
  --kin-button-toggle-color-selected: var(--kin-color-tertiary-contrast);
  --kin-button-toggle-indicator-color: var(--kin-color-tertiary-border);
}`;
}
