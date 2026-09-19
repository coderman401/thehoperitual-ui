import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { SwitchComponent } from '@kinetic-ui/core/switch';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { JsonPipe } from '@angular/common';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    SwitchComponent,
    FormsModule,
    ReactiveFormsModule,
    JsonPipe,
    FormField,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent
  , ImportBlockComponent],
  templateUrl: './switch-doc.html',
})
export class SwitchDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-switch-track-border-radius',         fallback: 'var(--radius-full)',               description: 'Track border radius (pill shape by default).' },
    { name: '--kin-switch-track-border-radius-rect',    fallback: 'var(--radius-xs)',                 description: 'Track border radius for the rectangular variant.' },
    { name: '--kin-switch-track-background',            fallback: 'var(--kin-color-neutral-hover)',    description: 'Track background in the unchecked state.' },
    { name: '--kin-switch-track-background-checked',    fallback: 'var(--kin-color-primary)',          description: 'Track background in the checked state.' },
    { name: '--kin-switch-thumb-border-radius',         fallback: 'var(--radius-full)',               description: 'Thumb border radius (circle by default).' },
    { name: '--kin-switch-thumb-border-radius-rect',    fallback: 'var(--radius-xxs)',                description: 'Thumb border radius for the rectangular variant.' },
    { name: '--kin-switch-thumb-background',            fallback: 'var(--kin-color-surface)',          description: 'Thumb background color.' },
    { name: '--kin-switch-thumb-shadow',                fallback: 'var(--shadow-sm)',                  description: 'Box shadow of the thumb.' },
    { name: '--kin-switch-focus-ring-color',            fallback: 'var(--kin-color-primary)',          description: 'Focus ring color.' },
    { name: '--kin-switch-label-color',                 fallback: 'var(--kin-color-on-surface)',       description: 'Label text color.' },
  ];
  // Live demos
  readonly checked1 = signal(false);
  readonly checked2 = signal(true);
  readonly checked3 = signal(false);
  readonly formCtrl = new FormControl(false);

  // Simulated Signal Form for live demo
  readonly prefsFormModel = signal({
    wifi: true,
    bluetooth: false,
    airplane: false,
  });

  readonly prefsForm = form(this.prefsFormModel);

  updatePref(key: 'wifi' | 'bluetooth' | 'airplane', val: boolean) {
    this.prefsFormModel.update((m) => ({ ...m, [key]: val }));
  }

  inputs: ApiProperty[] = [
    {
      name: 'checked',
      type: 'ModelSignal<boolean>',
      default: 'false',
      description:
        'Two-way bindable checked state. Works perfectly with [(checked)], ngModel, and FormControl.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Accessible label text. Alternatively, project content via <ng-content>.',
    },
    {
      name: 'labelPosition',
      type: "'before' | 'after'",
      default: "'after'",
      description: 'Position of the label relative to the switch.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
      description: 'Semantic color applied when the switch is checked.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls the dimensions of the switch track and thumb.',
    },
    {
      name: 'rectangular',
      type: 'boolean',
      default: 'false',
      description: 'Applies sharp, rectangular corners instead of the default pill shape.',
    },
    {
      name: 'checkedIcon',
      type: 'string',
      default: 'undefined',
      description:
        'Material Symbols Rounded icon name to display inside the thumb when checked (e.g. "check").',
    },
    {
      name: 'uncheckedIcon',
      type: 'string',
      default: 'undefined',
      description:
        'Material Symbols Rounded icon name to display inside the thumb when unchecked (e.g. "close").',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all interaction.',
    },
  ];

  basicCode = `<kin-switch [(checked)]="wifiEnabled" label="Wi-Fi"></kin-switch>

<kin-switch [disabled]="true" label="Disabled"></kin-switch>

<kin-switch [disabled]="true"[checked]="true" label="Disabled"></kin-switch>`;
  colorsCode = `<kin-switch color="primary" [checked]="true" label="Primary"></kin-switch>
<kin-switch color="secondary" [checked]="true" label="Secondary"></kin-switch>
<kin-switch color="success" [checked]="true" label="Success"></kin-switch>
<kin-switch color="danger" [checked]="true" label="Danger"></kin-switch>`;

  sizesCode = `<kin-switch size="sm" [checked]="true" label="Small"></kin-switch>
<kin-switch size="md" [checked]="true" label="Medium"></kin-switch>
<kin-switch size="lg" [checked]="true" label="Large"></kin-switch>`;

  shapesCode = `<!-- Default Pill -->
<kin-switch [checked]="true" label="Pill"></kin-switch>

<!-- Rectangular -->
<kin-switch rectangular [checked]="true" label="Rectangular"></kin-switch>`;

  iconsCode = `<kin-switch
  checkedIcon="check"
  uncheckedIcon="close"
  [(checked)]="val"
  label="Dark Mode"
></kin-switch>`;

  labelPosCode = `<kin-switch labelPosition="after" label="Label After"></kin-switch>
<kin-switch labelPosition="before" label="Label Before"></kin-switch>`;

  reactiveCode = `import { FormControl } from '@angular/forms';
readonly airplaneMode = new FormControl(false);

<kin-switch [formControl]="airplaneMode" label="Airplane Mode"></kin-switch>`;

  signalCode = `import { form, FormField } from '@angular/forms/signals';

readonly prefsFormModel = signal({
  wifi: true,
  bluetooth: false,
  airplane: false,
});
readonly prefsForm = form(this.prefsFormModel);

<kin-switch [formField]="prefsForm.wifi" label="Wi-Fi"></kin-switch>
<kin-switch [formField]="prefsForm.bluetooth" label="Bluetooth"></kin-switch>

<h3>You chose:</h3>
<p>{{prefsForm().value() | json}}</p>`;

  stylingCode = `/* Custom switch with danger color */
.my-switch {
  --kin-switch-track-background-checked: var(--kin-color-danger);
  --kin-switch-focus-ring-color:         var(--kin-color-danger);
}`;
}
