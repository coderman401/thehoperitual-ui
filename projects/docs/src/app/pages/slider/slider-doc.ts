import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { KinSliderComponent, type SliderRange } from '@thehoperitual/ui/slider';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { BindingCodeComponent, BindingSnippets } from '../../shared/binding-code/binding-code';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-slider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent, CodeBlockComponent, ApiTableComponent, ImportBlockComponent, BindingCodeComponent,
    DocCssTokenTableComponent, KinSliderComponent, FormsModule, ReactiveFormsModule, JsonPipe,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent,
  ],
  templateUrl: './slider-doc.html',
})
export class SliderDocComponent {
  activeTab = signal('overview');

  readonly volume = signal(40);
  readonly price = signal<SliderRange>([20, 80]);
  readonly rating = signal(3);
  readonly temperature = signal(21);
  readonly committed = signal<number | null>(null);
  readonly brightness = new FormControl(60, { nonNullable: true });

  readonly percent = (value: number) => `${value}%`;
  readonly dollars = (value: number) => `$${value}`;
  readonly degrees = (value: number) => `${value}°C`;

  basicCode = `<kin-slider aria-label="Volume" [(value)]="volume" />

volume = signal(40);`;

  discreteCode = `<kin-slider aria-label="Volume" [discrete]="true" [displayWith]="percent" [(value)]="volume" />

percent = (value: number) => \`\${value}%\`;`;

  showLabelCode = `<kin-slider aria-label="Volume" [showLabel]="true" [displayWith]="percent" [(value)]="volume" />

<kin-slider
  aria-label="Budget"
  [range]="true"
  [showLabel]="true"
  [displayWith]="dollars"
  [(value)]="price"
/>`;

  stepsCode = `<kin-slider
  aria-label="Rating"
  [min]="1"
  [max]="5"
  [step]="1"
  [showTicks]="true"
  [discrete]="true"
  [(value)]="rating"
/>`;

  rangeCode = `<kin-slider
  aria-label="Price"
  [range]="true"
  [min]="0"
  [max]="100"
  [step]="5"
  [discrete]="true"
  [displayWith]="dollars"
  [(value)]="price"
/>

price = signal<SliderRange>([20, 80]);`;

  colorsCode = `<kin-slider color="primary" aria-label="Primary" [(value)]="volume" />
<kin-slider color="secondary" aria-label="Secondary" [(value)]="volume" />
<kin-slider color="success" aria-label="Success" [(value)]="volume" />
<kin-slider color="warning" aria-label="Warning" [(value)]="volume" />
<kin-slider color="danger" aria-label="Danger" [(value)]="volume" />`;

  sizesCode = `<kin-slider size="sm" aria-label="Small" [(value)]="volume" />
<kin-slider size="md" aria-label="Medium" [(value)]="volume" />
<kin-slider size="lg" aria-label="Large" [(value)]="volume" />`;

  disabledCode = `<kin-slider aria-label="Locked" [disabled]="true" [(value)]="volume" />`;

  commitCode = `<kin-slider
  aria-label="Temperature"
  [min]="16"
  [max]="28"
  [discrete]="true"
  [displayWith]="degrees"
  [(value)]="temperature"
  (valueCommitted)="save($event)"
/>`;

  bindingSnippets: BindingSnippets = {
    templateDriven: `// imports: [FormsModule, KinSliderComponent]
volume = signal(40);

<kin-slider aria-label="Volume" [(ngModel)]="volume" />`,
    reactive: `// imports: [ReactiveFormsModule, KinSliderComponent]
readonly brightness = new FormControl(60);

<kin-slider aria-label="Brightness" [formControl]="brightness" />`,
    signalForms: `// imports: [FormField, KinSliderComponent]
import { form, FormField } from '@angular/forms/signals';

readonly settingsModel = signal({ volume: 40 });
readonly settingsForm = form(this.settingsModel);

<kin-slider aria-label="Volume" [formField]="settingsForm.volume" />`,
    signalModel: `// imports: [KinSliderComponent]
volume = signal(40);

<kin-slider aria-label="Volume" [(value)]="volume" />`,
  };

  inputs: ApiProperty[] = [
    { name: 'value', type: 'number | [number, number]', default: 'min', description: 'Current value. A range slider uses [low, high]. Two-way bindable as [(value)].' },
    { name: 'min', type: 'number', default: '0', description: 'Lowest value.' },
    { name: 'max', type: 'number', default: '100', description: 'Highest value.' },
    { name: 'step', type: 'number', default: '1', description: 'Amount the value moves by. Values snap to it.' },
    { name: 'range', type: 'boolean', default: 'false', description: 'Shows two thumbs that pick a low and a high value.' },
    { name: 'discrete', type: 'boolean', default: 'false', description: 'Shows the value above a thumb only while it is hovered, focused or dragged.' },
    { name: 'showLabel', type: 'boolean', default: 'false', description: 'Keeps the value label above each thumb all the time and leaves room for it. Shown even without discrete.' },
    { name: 'showTicks', type: 'boolean', default: 'false', description: 'Draws a mark at every step. Left out when there are more than 50 steps.' },
    { name: 'displayWith', type: '(value: number) => string', default: 'String', description: 'Formats the value shown above the thumb and read out by screen readers.' },
    { name: 'color', type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'", default: "'primary'", description: 'Semantic color of the filled track and thumb.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Thickness of the track and size of the thumb.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Turns the slider off.' },
    { name: 'name', type: 'string', default: "''", description: 'Name of the native input, so the value is submitted with a form.' },
    { name: 'aria-label', type: 'string', default: "''", description: 'Accessible name. Required unless aria-labelledby is set.' },
    { name: 'aria-labelledby', type: 'string', default: "''", description: 'ID of an element that names the slider.' },
    { name: 'startLabel', type: 'string', default: "'Minimum'", description: 'Added to the name of the lower thumb of a range slider.' },
    { name: 'endLabel', type: 'string', default: "'Maximum'", description: 'Added to the name of the upper thumb of a range slider.' },
  ];

  outputs: ApiProperty[] = [
    { name: 'valueChange', type: 'number | [number, number]', description: 'Emits on every change while dragging or pressing keys.' },
    { name: 'valueCommitted', type: 'number | [number, number]', description: 'Emits once when a drag ends or a key press settles. Use it to save.' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-slider-track-background', fallback: 'var(--kin-color-neutral)', description: 'Background of the track.' },
    { name: '--kin-slider-fill-background', fallback: 'var(--kin-color-primary)', description: 'Color of the filled part of the track.' },
    { name: '--kin-slider-thumb-background', fallback: 'var(--kin-color-primary)', description: 'Color of the thumb. Follows the color variant.' },
    { name: '--kin-slider-thumb-border-color', fallback: 'var(--kin-color-surface)', description: 'Thin rim that sets the thumb apart from the track.' },
    { name: '--kin-slider-thumb-border-width', fallback: 'calc(var(--kin-border-width) * 1.5)', description: 'Width of the rim around the thumb.' },
    { name: '--kin-slider-tick-color', fallback: 'var(--kin-color-on-surface-variant)', description: 'Tick marks on the empty part of the track.' },
    { name: '--kin-slider-tick-color-active', fallback: 'var(--kin-color-on-primary)', description: 'Tick marks on the filled part.' },
    { name: '--kin-slider-label-background', fallback: 'var(--kin-color-on-surface)', description: 'Background of the value label.' },
    { name: '--kin-slider-label-color', fallback: 'var(--kin-color-surface)', description: 'Text color of the value label.' },
    { name: '--kin-slider-focus-ring-color', fallback: 'var(--kin-color-primary-ring)', description: 'Focus ring around the thumb.' },
  ];

  stylingCode = `/* A taller track in your own color */
kin-slider.volume {
  --kin-slider-track-height: 1.25rem;
  --kin-slider-fill-background: var(--kin-color-tertiary);
  --kin-slider-thumb-background: var(--kin-color-tertiary);
}`;
}
