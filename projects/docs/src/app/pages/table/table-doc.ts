import { ChangeDetectionStrategy, Component, resource, signal } from '@angular/core';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import {
  TableCellDirective,
  TableComponent,
  TableRowDetailsDirective,
  type TableState,
} from '@thehoperitual/ui/table';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { COLUMN_OPTIONS, CSS_TOKENS, INPUTS, OUTPUTS, TYPES } from './table-doc.api';
import {
  AVAILABILITY_COLUMN,
  BASIC_COLUMNS,
  BASIC_HTML,
  BASIC_ROWS,
  BASIC_SETUP,
  EMPTY_HTML,
  INTERACTIVE_HTML,
  INTERACTIVE_SETUP,
  INVENTORY,
  INVENTORY_COLUMNS,
  INTERACTIVE_ROWS_HTML,
  INTERACTIVE_ROWS_SETUP,
  LOOKUP_COLUMNS,
  LOOKUP_ROWS,
  type LookupItem,
  type InventoryItem,
  SERVER_HTML,
  SERVER_SETUP,
  STYLING_CSS,
  VARIANTS_HTML,
  WAREHOUSE_COLUMNS,
} from './table-doc.examples';

@Component({
  selector: 'doc-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApiTableComponent,
    BadgeComponent,
    CodeBlockComponent,
    DocPageComponent,
    ImportBlockComponent,
    KinTabComponent,
    KinTabListComponent,
    KinTabPanelComponent,
    KinTabsComponent,
    TableCellDirective,
    TableComponent,
    TableRowDetailsDirective,
  ],
  templateUrl: './table-doc.html',
  styleUrl: './table-doc.scss',
})
export class TableDocComponent {
  protected readonly activeTab = signal('overview');
  protected readonly inventory = INVENTORY;
  protected readonly warehouseTotal = INVENTORY.length;
  protected readonly basicRows = BASIC_ROWS;
  protected readonly basicColumns = BASIC_COLUMNS;
  protected readonly availabilityColumn = AVAILABILITY_COLUMN;
  protected readonly columns = INVENTORY_COLUMNS;
  protected readonly warehouseColumns = WAREHOUSE_COLUMNS;
  protected readonly lookupRows = LOOKUP_ROWS;
  protected readonly lookupColumns = LOOKUP_COLUMNS;
  protected readonly rowKey = (row: InventoryItem) => row.id;
  protected readonly rowActionLabel = (row: InventoryItem) => 'Check stock for ' + row.item;
  protected readonly rowDetailLabel = (row: LookupItem) => row.item;
  protected readonly activeRow = signal<LookupItem | null>(null);
  protected readonly state = signal<TableState>({ page: 1, sort: null });
  protected readonly warehouseState = signal<TableState>({ page: 1, sort: null });

  protected readonly warehouse = resource({
    params: () => this.warehouseState(),
    loader: async ({ params: { page, sort } }) => {
      await new Promise((resolve) => setTimeout(resolve, 200));
      const rows = sort
        ? [...INVENTORY].sort((first, second) => {
            const order =
              sort.column === 'stock'
                ? first.stock - second.stock
                : first.item.localeCompare(second.item);
            return sort.direction === 'asc' ? order : -order;
          })
        : INVENTORY;
      const start = (page - 1) * 4;
      return rows.slice(start, start + 4);
    },
  });

  protected readonly basicSetup = BASIC_SETUP;
  protected readonly basicHtml = BASIC_HTML;
  protected readonly interactiveSetup = INTERACTIVE_SETUP;
  protected readonly interactiveHtml = INTERACTIVE_HTML;
  protected readonly interactiveRowsHtml = INTERACTIVE_ROWS_HTML;
  protected readonly interactiveRowsSetup = INTERACTIVE_ROWS_SETUP;
  protected readonly serverSetup = SERVER_SETUP;
  protected readonly serverHtml = SERVER_HTML;
  protected readonly emptyHtml = EMPTY_HTML;
  protected readonly stylingCss = STYLING_CSS;
  protected readonly variantsHtml = VARIANTS_HTML;
  protected readonly inputs = INPUTS;
  protected readonly outputs = OUTPUTS;
  protected readonly columnOptions = COLUMN_OPTIONS;
  protected readonly types = TYPES;
  protected readonly cssTokens = CSS_TOKENS;
}
