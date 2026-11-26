import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import {
  VirtualScrollComponent,
  VirtualScrollItemDirective,
} from '@thehoperitual/ui/virtual-scroll';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-virtual-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ImportBlockComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    VirtualScrollComponent,
    VirtualScrollItemDirective,
  ],
  templateUrl: './virtual-scroll-doc.html',
  styleUrl: './virtual-scroll-doc.scss',
})
export class VirtualScrollDocComponent {
  protected readonly activeTab = signal('overview');
  protected readonly firstVisibleIndex = signal(0);
  protected readonly records = Array.from({ length: 10_000 }, (_, index) => ({
    id: index + 1,
    name: `Record ${index + 1}`,
  }));
  protected readonly trackRecord = (_index: number, record: { id: number }) => record.id;

  protected readonly viewportInputs: ApiProperty[] = [
    {
      name: 'label',
      type: 'string',
      default: 'Required',
      description: 'Accessible name of the scroll region.',
    },
    {
      name: 'itemSize',
      type: 'number',
      default: '48',
      description:
        'Positive fixed row height in pixels. For a custom height, match the projected row’s outer height to this value.',
    },
  ];

  protected readonly rowTemplateApi: ApiProperty[] = [
    {
      name: 'of',
      type: 'readonly T[]',
      default: 'Required',
      description: 'Items in display order. Pass a new array reference when the records change.',
    },
    {
      name: 'trackBy',
      type: 'TrackByFunction<T>',
      description: 'Optional stable identity function. Its index is relative to the whole array.',
    },
    { name: 'let item', type: 'T', description: 'The current item.' },
    {
      name: 'let index = index',
      type: 'number',
      description: 'The zero-based index in the whole array.',
    },
  ];

  protected readonly viewportOutput: ApiProperty[] = [
    {
      name: 'scrolledIndexChange',
      type: 'number',
      description: 'Emits the zero-based index of the first visible item when it changes.',
    },
  ];

  protected readonly viewportMethod: ApiProperty[] = [
    {
      name: 'scrollToIndex(index)',
      type: '(index: number) => void',
      description:
        'Jumps instantly to a valid zero-based index after the viewport mounts. Near the end, the jump is limited by the maximum scroll position.',
    },
  ];

  protected readonly setupCode = `import { Component } from '@angular/core';
import {
  VirtualScrollComponent,
  VirtualScrollItemDirective,
} from '@thehoperitual/ui/virtual-scroll';

@Component({
  selector: 'app-records',
  imports: [VirtualScrollComponent, VirtualScrollItemDirective],
  templateUrl: './records.html',
})
export class RecordsComponent {
  readonly records = Array.from({ length: 10_000 }, (_, index) => ({
    id: index + 1,
    name: \`Record \${index + 1}\`,
  }));
}`;

  protected readonly basicCode = `<kin-virtual-scroll label="Records">
  <div *kinVirtualScrollItem="let record of records; let index = index">
    {{ index + 1 }}. {{ record.name }}
  </div>
</kin-virtual-scroll>`;

  protected readonly navigationCode = `<!-- In records.html -->
<button type="button" (click)="viewport.scrollToIndex(4999)">Go to row 5,000</button>
<p>First visible row {{ firstVisibleIndex() + 1 }}</p>

<kin-virtual-scroll
  #viewport
  label="Records"
  (scrolledIndexChange)="firstVisibleIndex.set($event)"
>
  <div *kinVirtualScrollItem="let record of records; trackBy: trackRecord">
    {{ record.name }}
  </div>
</kin-virtual-scroll>`;

  protected readonly trackingCode = `// Add to RecordsComponent and import signal from @angular/core.
readonly firstVisibleIndex = signal(0);
readonly trackRecord = (_index: number, record: { id: number }) => record.id;`;

  protected readonly compactCode = `<kin-virtual-scroll class="compact-viewport" label="Compact records" [itemSize]="36">
  <div class="compact-row" *kinVirtualScrollItem="let record of records">
    {{ record.name }}
  </div>
</kin-virtual-scroll>`;

  protected readonly compactStyles = `.compact-viewport {
  block-size: 12rem;
}

.compact-row {
  box-sizing: border-box;
  block-size: 36px;
}`;
}
