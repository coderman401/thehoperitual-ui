import type { TableColumn } from '@thehoperitual/ui/table';

export interface InventoryItem {
  readonly id: number;
  readonly item: string;
  readonly collection: string;
  readonly stock: number;
}

export interface LookupItem extends InventoryItem {
  readonly sku: string;
  readonly shelf: string;
}

export const LOOKUP_ROWS: readonly LookupItem[] = [
  { id: 1, item: 'Grid notebook', collection: 'Stationery', stock: 42, sku: 'NB-104', shelf: 'A2' },
  { id: 2, item: 'Brass ruler', collection: 'Desk tools', stock: 8, sku: 'RL-208', shelf: 'B1' },
  { id: 3, item: 'Canvas pouch', collection: 'Storage', stock: 0, sku: 'PC-316', shelf: 'C3' },
];

export const LOOKUP_COLUMNS = [
  { key: 'item', header: 'Item', sortable: true },
  { key: 'collection', header: 'Collection' },
] satisfies readonly TableColumn<LookupItem>[];

export const INVENTORY: readonly InventoryItem[] = [
  { id: 1, item: 'Grid notebook', collection: 'Stationery', stock: 42 },
  { id: 2, item: 'Brass ruler', collection: 'Desk tools', stock: 8 },
  { id: 3, item: 'Canvas pouch', collection: 'Storage', stock: 0 },
  { id: 4, item: 'Dot stickers', collection: 'Stationery', stock: 64 },
  { id: 5, item: 'Weekly planner', collection: 'Stationery', stock: 16 },
  { id: 6, item: 'Binder clips', collection: 'Desk tools', stock: 3 },
  { id: 7, item: 'Index tabs', collection: 'Stationery', stock: 0 },
  { id: 8, item: 'Paper tray', collection: 'Storage', stock: 12 },
  { id: 9, item: 'Card holder', collection: 'Storage', stock: 20 },
  { id: 10, item: 'Fineliner set', collection: 'Desk tools', stock: 5 },
];

export const BASIC_ROWS = INVENTORY.slice(0, 2);
export const BASIC_COLUMNS = [
  { key: 'item', header: 'Item' },
  { key: 'stock', header: 'In stock', align: 'end' },
] as const;

export const AVAILABILITY_COLUMN: TableColumn<InventoryItem> = {
  key: 'availability',
  header: 'Availability',
  sortable: true,
  sortValue: (row) => row.stock > 0,
};
export const WAREHOUSE_COLUMNS = [
  { key: 'item', header: 'Item', sortable: true },
  { key: 'stock', header: 'In stock', sortable: true, align: 'end' },
] as const;
export const INVENTORY_COLUMNS = [
  WAREHOUSE_COLUMNS[0],
  { key: 'category', header: 'Collection', sortable: true, value: (row) => row.collection },
  AVAILABILITY_COLUMN,
  WAREHOUSE_COLUMNS[1],
] satisfies readonly TableColumn<InventoryItem>[];

export const BASIC_SETUP = `import { TableComponent, type TableColumn } from '@thehoperitual/ui/table';

// Add TableComponent to your standalone component's imports.
interface Item {
  item: string;
  stock: number;
}

// In your component
readonly rows: Item[] = [
  { item: 'Grid notebook', stock: 42 },
  { item: 'Brass ruler', stock: 8 },
];
readonly columns: TableColumn<Item>[] = [
  { key: 'item', header: 'Item' },
  { key: 'stock', header: 'In stock', align: 'end' },
];`;

export const BASIC_HTML = `<kin-table caption="Stock check" [rows]="rows" [columns]="columns" />`;

export const VARIANTS_HTML = `<kin-table variant="outlined" caption="Outlined stock check" [rows]="rows" [columns]="columns" />
<kin-table variant="elevated" caption="Elevated stock check" [rows]="rows" [columns]="columns" />`;

export const INTERACTIVE_ROWS_HTML = `<kin-table
  caption="Stock lookup"
  [rows]="lookupRows"
  [columns]="lookupColumns"
  [rowKey]="rowKey"
  [striped]="true"
  [rowActionLabel]="rowActionLabel"
  [rowDetailLabel]="rowDetailLabel"
  (rowActivate)="activeRow.set($event)"
>
  <ng-template [kinTableRowDetails]="lookupRows" let-item>
    <dl class="stock-details">
      <div><dt>SKU</dt><dd>{{ item.sku }}</dd></div>
      <div><dt>Shelf</dt><dd>{{ item.shelf }}</dd></div>
    </dl>
  </ng-template>
</kin-table>
<p role="status">
  @if (activeRow(); as item) {
    @if (item.stock) {
      {{ item.item }} has {{ item.stock }} units in stock.
    } @else {
      {{ item.item }} is out of stock.
    }
  }
</p>`;

export const INTERACTIVE_ROWS_SETUP = `import { signal } from '@angular/core';
import { TableComponent, TableRowDetailsDirective, type TableColumn } from '@thehoperitual/ui/table';

// Add TableComponent and TableRowDetailsDirective to your component's imports.
interface LookupItem {
  id: number;
  item: string;
  collection: string;
  stock: number;
  sku: string;
  shelf: string;
}

// In your component
readonly lookupRows: readonly LookupItem[] = ${JSON.stringify(LOOKUP_ROWS, null, 2)};
readonly lookupColumns: readonly TableColumn<LookupItem>[] = [
  { key: 'item', header: 'Item', sortable: true },
  { key: 'collection', header: 'Collection' },
];
readonly rowKey = (row: LookupItem) => row.id;
readonly rowActionLabel = (row: LookupItem) => 'Check stock for ' + row.item;
readonly rowDetailLabel = (row: LookupItem) => row.item;
readonly activeRow = signal<LookupItem | null>(null);`;

export const INTERACTIVE_SETUP = `import { signal } from '@angular/core';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { TableCellDirective, TableComponent, type TableColumn, type TableState } from '@thehoperitual/ui/table';

// Add BadgeComponent, TableComponent and TableCellDirective to imports.
interface InventoryItem {
  id: number;
  item: string;
  collection: string;
  stock: number;
}

// In your component
readonly inventory: InventoryItem[] = ${JSON.stringify(INVENTORY, null, 2)};
readonly rowKey = (row: InventoryItem) => row.id;
readonly state = signal<TableState>({ page: 1, sort: null });
readonly availabilityColumn: TableColumn<InventoryItem> = {
  key: 'availability',
  header: 'Availability',
  sortable: true,
  sortValue: (row) => row.stock > 0,
};
readonly columns: readonly TableColumn<InventoryItem>[] = [
  { key: 'item', header: 'Item', sortable: true },
  { key: 'category', header: 'Collection', sortable: true, value: (row) => row.collection },
  this.availabilityColumn,
  { key: 'stock', header: 'In stock', sortable: true, align: 'end' },
];`;

export const INTERACTIVE_HTML = `<kin-table
  class="inventory-table"
  caption="Desk supply inventory"
  [rows]="inventory"
  [columns]="columns"
  [rowKey]="rowKey"
  [pageSize]="4"
  [(state)]="state"
  density="compact"
  [striped]="true"
>
  <ng-template [kinTableCell]="availabilityColumn" let-row>
    <kin-badge
      role="presentation"
      [color]="row.stock > 0 ? 'success' : 'neutral'"
      [text]="row.stock > 0 ? 'Available' : 'Out of stock'"
    />
  </ng-template>
</kin-table>`;

export const SERVER_HTML = `@if (result.error()) {
  <p role="alert">Could not load inventory.</p>
  <button type="button" (click)="result.reload()">Retry</button>
}
<kin-table
  caption="Warehouse inventory"
  mode="server"
  [rows]="result.hasValue() ? result.value().rows : []"
  [totalItems]="totalItems()"
  [loading]="result.isLoading()"
  loadingText="Fetching warehouse stock…"
  [columns]="columns"
  [pageSize]="4"
  [(state)]="state"
/>`;

export const SERVER_SETUP = `import { linkedSignal, resource, signal } from '@angular/core';
import type { TableState } from '@thehoperitual/ui/table';

// In your component, using your API's row type and column definitions
readonly state = signal<TableState>({ page: 1, sort: null });
readonly result = resource({
  params: () => this.state(),
  loader: async ({ params: { page, sort }, abortSignal }) => {
    const query = new URLSearchParams({ page: String(page), pageSize: '4' });
    if (sort) {
      query.set('sort', sort.column);
      query.set('direction', sort.direction);
    }

    const response = await fetch('/api/inventory?' + query, { signal: abortSignal });
    if (!response.ok) throw new Error('Could not load inventory');
    return (await response.json()) as { rows: InventoryItem[]; total: number };
  },
});
readonly totalItems = linkedSignal({
  source: () => this.result.hasValue() ? this.result.value().total : undefined,
  computation: (total, previous) => total ?? previous?.value ?? 0,
});`;

export const EMPTY_HTML = `<kin-table
  caption="Backordered items"
  [rows]="[]"
  [columns]="columns"
  emptyText="No items are backordered."
/>`;

export const STYLING_CSS = `.inventory-table {
  --kin-table-header-background: var(--kin-color-primary-subtle);
  --kin-table-cell-padding-inline: var(--space-3);
  --kin-table-min-width: 30rem;
}`;
