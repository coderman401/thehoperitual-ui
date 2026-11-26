import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ChipComponent } from '@thehoperitual/ui/chip';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent, CodeBlockComponent, ApiTableComponent, ChipComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './chip-doc.html',
})
export class ChipDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-chip-border-radius',          fallback: 'var(--radius-inner)',              description: 'Border radius for the default chip.' },
    { name: '--kin-chip-border-radius-sm',       fallback: 'var(--radius-inner)',             description: 'Border radius for the small chip size.' },
    { name: '--kin-chip-border-radius-round',    fallback: 'var(--radius-base)',            description: 'Border radius for the pill/round chip.' },
    { name: '--kin-chip-border-width',           fallback: 'var(--kin-border-width)',                           description: 'Border width of the chip.' },
    { name: '--kin-chip-border-color',           fallback: 'var(--kin-color-outline)',      description: 'Border color of the chip.' },
    { name: '--kin-chip-color',                  fallback: 'var(--kin-color-on-surface)',   description: 'Text color of the chip.' },
    { name: '--kin-chip-background',             fallback: 'transparent',                   description: 'Default background of the chip.' },
    { name: '--kin-chip-background-hover',       fallback: 'var(--kin-color-surface-hover)',description: 'Background on hover.' },
    { name: '--kin-chip-background-selected',    fallback: 'var(--kin-color-primary-subtle)',      description: 'Background when the chip is selected.' },
    { name: '--kin-chip-color-selected',         fallback: 'var(--kin-color-primary-contrast)',   description: 'Text color when the chip is selected.' },
    { name: '--kin-chip-font-size',              fallback: 'var(--font-size-xs)',           description: 'Font size of the chip label.' },
    { name: '--kin-chip-font-weight',            fallback: 'var(--font-weight-bold)',     description: 'Font weight of the chip label.' },
    { name: '--kin-chip-padding-sm', description: 'Padding of the small chip.' },
    { name: '--kin-chip-padding-md', description: 'Padding of the default (medium) chip.' },
    { name: '--kin-chip-focus-ring-color', description: 'Focus ring color (follows the chip color by default).' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'color',
      type: "'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'neutral'",
      description: 'The color theme of the chip.',
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'md'",
      description: 'The size of the chip.',
    },
    {
      name: 'rounded',
      type: 'boolean',
      default: 'true',
      description: 'When true, gives the chip fully rounded (pill) corners.',
    },
    {
      name: 'selectable',
      type: 'boolean',
      default: 'false',
      description: 'Enables click interactions, hover states, and two-way selection binding.',
    },
    {
      name: 'removable',
      type: 'boolean',
      default: 'false',
      description: 'Shows a remove button and emits the removed event.',
    },
    {
      name: 'checkIcon',
      type: 'string',
      default: "'check'",
      description: 'The Material Symbol icon name to display when selected.',
    },
    {
      name: 'removeIcon',
      type: 'string',
      default: "'close'",
      description: 'The Material Symbol icon name to display for the remove button.',
    },
    {
      name: 'selected',
      type: 'ModelSignal<boolean>',
      default: 'false',
      description:
        'Two-way bindable signal indicating selection state (requires selectable to be true).',
    },
  ];

  outputs: ApiProperty[] = [
    {
      name: 'removed',
      type: 'EventEmitter<void>',
      description: 'Emitted when the remove button is clicked.',
    },
    {
      name: 'chipSelection',
      type: 'EventEmitter<boolean>',
      description: 'Emitted when a selectable chip is toggled, containing the new selection state.',
    },
  ];

  basicCode = `<!-- Semantic Colors -->
<kin-chip color="neutral">Neutral</kin-chip>
<kin-chip color="primary">Primary</kin-chip>
<kin-chip color="success">Success</kin-chip>
<kin-chip color="warning">Warning</kin-chip>
<kin-chip color="danger">Danger</kin-chip>`;

  appearanceCode = `<!-- Small Size -->
<kin-chip size="sm">Small Tag</kin-chip>

<!-- Disable full rounding (sharp corners) -->
<kin-chip [rounded]="false">Sharp Corners</kin-chip>`;

  interactiveCode = `<!-- Removable Chip -->
<kin-chip [removable]="true" (removed)="onRemove()">
  Filter Tag
</kin-chip>

<!-- Selectable / Filter Chip -->
<kin-chip
  [selectable]="true"
  [(selected)]="isFilterActive"
>
  Select Me
</kin-chip>

<!-- Custom Icons -->
<kin-chip
  [selectable]="true"
  [selected]="true"
  checkIcon="done_all"
>
  Custom Check
</kin-chip>`;

  stylingCode = `/* Custom pill chip */
.my-chip {
  --kin-chip-border-radius:          var(--radius-full);
  --kin-chip-background-selected:    var(--kin-color-secondary);
  --kin-chip-color-selected:         var(--kin-color-on-secondary);
  --kin-chip-border-color:           var(--kin-color-secondary);
}`;
}
