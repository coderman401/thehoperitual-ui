import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ChipComponent } from '@kinetic-ui/core/chip';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';

@Component({
  selector: 'doc-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, CodeBlockComponent, ApiTableComponent, ChipComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './chip-doc.html',
})
export class ChipDocComponent {
  activeTab = signal('overview');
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
}
