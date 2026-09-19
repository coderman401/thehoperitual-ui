import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { CheckboxComponent } from '@kinetic-ui/core/checkbox';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { JsonPipe } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

export interface Task {
  name: string;
  completed: boolean;
  subtasks?: Task[];
}

@Component({
  selector: 'doc-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    CheckboxComponent,
    FormsModule,
    ReactiveFormsModule,
    JsonPipe,
    FormField,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent
  , ImportBlockComponent],
  templateUrl: './checkbox-doc.html',
})
export class CheckboxDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-checkbox-border-radius',         fallback: '4px',                         description: 'Border radius of the checkbox box (default size).' },
    { name: '--kin-checkbox-border-radius-lg',      fallback: '6px',                         description: 'Border radius for the large size variant.' },
    { name: '--kin-checkbox-border-radius-circle',  fallback: 'var(--radius-full)',           description: 'Border radius for the circular variant.' },
    { name: '--kin-checkbox-border-width',          fallback: '2px',                         description: 'Border width of the checkbox box.' },
    { name: '--kin-checkbox-border-color',          fallback: 'var(--kin-color-outline)',     description: 'Border color in the unchecked state.' },
    { name: '--kin-checkbox-border-color-hover',    fallback: 'var(--kin-color-primary)',     description: 'Border color on hover.' },
    { name: '--kin-checkbox-background',            fallback: 'transparent',                  description: 'Background in the unchecked state.' },
    { name: '--kin-checkbox-background-checked',    fallback: 'var(--kin-color-primary)',     description: 'Background in the checked/indeterminate state.' },
    { name: '--kin-checkbox-color-checked',         fallback: 'var(--kin-color-on-primary)',  description: 'Icon color in the checked/indeterminate state.' },
    { name: '--kin-checkbox-focus-ring-color',      fallback: 'var(--kin-color-primary)',     description: 'Focus ring color.' },
    { name: '--kin-checkbox-label-color',           fallback: 'var(--kin-color-on-surface)',  description: 'Label text color.' },
  ];
  // Live demo signals
  readonly checked = signal(false);
  readonly formCtrl = new FormControl(false);

  // States demo logic
  readonly task = signal<Task>({
    name: 'Parent task',
    completed: false,
    subtasks: [
      { name: 'Child task 1', completed: false },
      { name: 'Child task 2', completed: false },
      { name: 'Child task 3', completed: false },
    ],
  });

  readonly partiallyComplete = computed(() => {
    const task = this.task();
    if (!task.subtasks) {
      return false;
    }
    return task.subtasks.some((t) => t.completed) && !task.subtasks.every((t) => t.completed);
  });
  update(completed: boolean, index?: number) {
    this.task.update((task) => {
      if (index === undefined) {
        task.completed = completed;
        task.subtasks?.forEach((t) => (t.completed = completed));
      } else {
        task.subtasks![index]!.completed = completed;
        task.completed = task.subtasks?.every((t) => t.completed) ?? true;
      }
      return { ...task };
    });
  }

  // Simulated Signal Form for live demo (since @angular/forms/signals is a separate package)
  readonly toppingsFormModel = signal({
    pepperoni: false,
    extracheese: false,
    mushroom: false,
  });

  readonly toppingsForm = form(this.toppingsFormModel);

  updateTopping(key: 'pepperoni' | 'extracheese' | 'mushroom', val: boolean) {
    this.toppingsFormModel.update((m) => ({ ...m, [key]: val }));
  }

  inputs: ApiProperty[] = [
    {
      name: 'checked',
      type: 'ModelSignal<boolean>',
      default: 'false',
      description:
        'Two-way bindable checked state. Works with [(checked)], ngModel, and FormControl.',
    },
    {
      name: 'indeterminate',
      type: 'boolean',
      default: 'false',
      description: 'Shows a dash instead of a checkmark. Visually signals a "partial" selection.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
      description: 'Semantic color applied to the checked/indeterminate box.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls the dimensions of the checkbox box and label font size.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Accessible label text. Alternatively, project content via <ng-content>.',
    },
    {
      name: 'labelPosition',
      type: "'start' | 'end'",
      default: "'end'",
      description: "Whether the label appears before ('start') or after ('end') the box.",
    },
    {
      name: 'circular',
      type: 'boolean',
      default: 'false',
      description: 'Applies fully rounded corners to the checkbox box, making it circular.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all interaction and applies reduced-opacity styling.',
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: 'Marks the underlying native input as required for form validation.',
    },
    {
      name: 'name',
      type: 'string',
      default: "''",
      description: 'HTML name attribute forwarded to the native input.',
    },
  ];

  basicCode = `<kin-checkbox label="Accept terms"></kin-checkbox>
<kin-checkbox [(checked)]="isChecked" label="Notify me"></kin-checkbox>`;

  circularCode = `<!-- Default (rounded square) -->
<kin-checkbox [checked]="true" label="Square"></kin-checkbox>

<!-- Circular -->
<kin-checkbox [circular]="true" [checked]="true" label="Circular"></kin-checkbox>`;

  colorsCode = `<kin-checkbox color="primary"   [checked]="true" label="Primary"></kin-checkbox>
<kin-checkbox color="secondary" [checked]="true" label="Secondary"></kin-checkbox>
<kin-checkbox color="success"   [checked]="true" label="Success"></kin-checkbox>
<kin-checkbox color="warning"   [checked]="true" label="Warning"></kin-checkbox>
<kin-checkbox color="danger"    [checked]="true" label="Danger"></kin-checkbox>`;

  sizesCode = `<kin-checkbox size="sm" [checked]="true" label="Small"></kin-checkbox>
<kin-checkbox size="md" [checked]="true" label="Medium (default)"></kin-checkbox>
<kin-checkbox size="lg" [checked]="true" label="Large"></kin-checkbox>`;

  statesCode = `<!-- Basic States -->
<div style="display: flex; gap: 24px; margin-bottom: 24px;">
  <kin-checkbox [checked]="true" label="Check me!"></kin-checkbox>
  <kin-checkbox [disabled]="true" label="Disabled"></kin-checkbox>
</div>

<!-- Indeterminate Example (Parent/Child) -->
<kin-checkbox
  [checked]="task().completed"
  (checkedChange)="update($event)"
  [indeterminate]="partiallyComplete()"
  [label]="task().name">
</kin-checkbox>

<div style="display: flex; flex-direction: column; gap: 16px; margin-inline-start: 32px; margin-top: 16px;">
  @for (subtask of task().subtasks; track subtask.name; let i = $index) {
    <kin-checkbox
      [checked]="subtask.completed"
      (checkedChange)="update($event, i)"
      [label]="subtask.name">
    </kin-checkbox>
  }
</div>`;

  labelPosCode = `<!-- Label after box (default) -->
<kin-checkbox labelPosition="end" label="Label on the right"></kin-checkbox>

<!-- Label before box -->
<kin-checkbox labelPosition="start" label="Label on the left"></kin-checkbox>`;

  ngModelCode = `<!-- Template-driven: two-way ngModel -->
<kin-checkbox [(ngModel)]="isAccepted" label="I accept the terms"></kin-checkbox>

<p>Accepted: {{ isAccepted }}</p>`;

  reactiveCode = `<!-- Reactive: FormControl -->
import { FormControl } from '@angular/forms';

readonly agreed = new FormControl(false);

<kin-checkbox [formControl]="agreed" label="I agree"></kin-checkbox>
<p>Value: {{ agreed.value }}</p>`;

  signalCode = `<!-- Signal-driven forms -->
import { form, FormField } from '@angular/forms/signals';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

readonly toppingsFormModel = signal({
  pepperoni: false,
  extracheese: false,
  mushroom: false,
});

readonly toppingsForm = form(this.toppingsFormModel);

<!-- Template binding -->
<h3>Select your toppings:</h3>

<kin-checkbox [formField]="toppingsForm.pepperoni" label="Pepperoni"></kin-checkbox>
<kin-checkbox [formField]="toppingsForm.extracheese" label="Extra Cheese"></kin-checkbox>
<kin-checkbox [formField]="toppingsForm.mushroom" label="Mushroom"></kin-checkbox>

<h3>You chose:</h3>
<p>{{toppingsForm().value() | json}}</p>`;

  stylingCode = `/* Custom secondary color checkbox */
.my-checkbox {
  --kin-checkbox-background-checked:   var(--kin-color-secondary);
  --kin-checkbox-color-checked:        var(--kin-color-on-secondary);
  --kin-checkbox-border-color-hover:   var(--kin-color-secondary);
  --kin-checkbox-focus-ring-color:     var(--kin-color-secondary);
}`;
}
