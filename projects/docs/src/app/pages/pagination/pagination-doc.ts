import { PaginationComponent } from '@thehoperitual/ui/pagination';
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { DocPageComponent } from "../../layout/doc-page";
import { CodeBlockComponent } from "../../shared/code-block/code-block";
import { ApiProperty, ApiTableComponent } from "../../shared/api-table/api-table";
import { CardComponent } from '@thehoperitual/ui/card';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { DocCssTokenTableComponent, CssToken } from '../../shared/css-token-table/css-token-table.component';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@thehoperitual/ui/tabs';


@Component({
  selector: 'doc-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    PaginationComponent,
    CardComponent,
    ImportBlockComponent,
    DocCssTokenTableComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent
  ],
  templateUrl: './pagination-doc.html',
})
export class PaginationDocComponent {
  activeTab = signal('overview');
  currentPage = signal(1);
  inputs: ApiProperty[] = [
    { name: 'ariaLabel', type: 'string', default: 'Pagination', description: 'Accessible name of the navigation landmark.' },
    { name: 'totalItems', type: 'number', description: 'Total number of items in the dataset.' },
    { name: 'currentPage', type: 'number', default: '1', description: 'Currently active page.' },
    { name: 'pageSize', type: 'number', default: '10', description: 'Items per page.' },
    {
      name: 'maxItemsCount',
      type: 'number',
      default: '5',
      description: 'total pages to show at time',
    },
    {
      name: 'showEllipsis',
      type: 'boolean',
      default: 'false',
      description: 'Weather to show ellipsis in b/w pages'
    },
    {
      name: 'showFirstLastPageArrow',
      type: 'boolean',
      default: 'false',
      description: 'Weather to show first and last page arrow buttons'
    }
  ];
  outputs: ApiProperty[] = [
    {
      name: 'pageChange',
      type: 'EventEmitter<number>',
      description: 'Emitted when the user navigates to a page.',
    },
  ];
  basicCode = `<kin-pagination
  [totalItems]="120"
  [currentPage]="currentPage()"
  [pageSize]="10"
  (pageChange)="currentPage.set($event)">
</kin-pagination>`;

  stylingCode = `/* Override component specific tokens */
.my-custom-pagination {
  --kin-pagination-item-bg-active: var(--kin-color-success);
  --kin-pagination-item-color-active: var(--kin-color-on-success);
  --kin-pagination-item-border-radius: var(--radius-sm);
  --kin-pagination-focus-ring-color: var(--kin-color-success);
}`;

  cssTokens: CssToken[] = [
    { name: '--kin-pagination-gap', fallback: 'var(--space-2)', description: 'Gap between pagination items' },
    { name: '--kin-pagination-item-size', fallback: '2.5rem', description: 'Width and height of each pagination item' },
    { name: '--kin-pagination-item-padding', fallback: 'var(--space-1)', description: 'Horizontal padding for pagination items' },
    { name: '--kin-pagination-item-border-radius', fallback: 'var(--radius-base)', description: 'Border radius of pagination items' },
    { name: '--kin-pagination-item-color', fallback: 'var(--kin-color-on-surface-variant)', description: 'Default text color' },
    { name: '--kin-pagination-item-color-hover', fallback: 'var(--kin-color-on-surface)', description: 'Text color on hover' },
    { name: '--kin-pagination-item-bg-hover', fallback: 'var(--kin-color-surface-hover)', description: 'Background color on hover' },
    { name: '--kin-pagination-item-color-active', fallback: 'var(--kin-color-on-primary)', description: 'Text color of the active item' },
    { name: '--kin-pagination-item-bg-active', fallback: 'var(--kin-color-primary)', description: 'Background color of the active item' },
    { name: '--kin-pagination-focus-ring-color', fallback: 'var(--kin-color-primary-ring)', description: 'Focus ring color' },
    { name: '--kin-pagination-font-size', fallback: 'var(--font-size-sm)', description: 'Font size of pagination text' },
    { name: '--kin-pagination-font-weight', fallback: 'var(--font-weight-bold)', description: 'Font weight of pagination text' },
  ];
}
