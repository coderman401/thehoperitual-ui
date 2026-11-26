# Table

Import the standalone `TableComponent` from `@thehoperitual/ui/table` and add it to your component's `imports`.

```ts
import { signal } from '@angular/core';
import { TableComponent, type TableColumn, type TableState } from '@thehoperitual/ui/table';

interface Item {
  id: number;
  name: string;
  stock: number;
}

// In the component that renders the table
readonly rows: readonly Item[] = [
  { id: 1, name: 'Grid notebook', stock: 42 },
  { id: 2, name: 'Canvas pouch', stock: 0 },
];

readonly columns: readonly TableColumn<Item>[] = [
  { key: 'name', header: 'Item', sortable: true },
  { key: 'stock', header: 'In stock', sortable: true, align: 'end' },
];

readonly rowKey = (row: Item) => row.id;
readonly state = signal<TableState>({ page: 1, sort: null });
```

```html
<kin-table
  caption="Desk supply inventory"
  variant="elevated"
  [rows]="rows"
  [columns]="columns"
  [rowKey]="rowKey"
  [pageSize]="10"
  [(state)]="state"
/>
```

## Inputs and state

| Name             | Default                   | Behavior                                                                                                |
| ---------------- | ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `caption`        | Required                  | Visible table title and accessible name.                                                                |
| `rows`           | Required                  | Full dataset in client mode. Active page in server mode.                                                |
| `columns`        | Required                  | Ordered column definitions with unique keys.                                                            |
| `rowKey`         | Row identity              | Stable, unique string or number returned for each row. Use this when replacing rows with fresh objects. |
| `rowActionLabel` | `undefined`               | Enables interactive rows. The callback supplies a visible label for each action button.                 |
| `pageSize`       | `0`                       | Set a positive integer to enable pagination. The controls appear when there is more than one page.      |
| `state`          | `{ page: 1, sort: null }` | Optional two-way model with a one-based page and a sort of `{ column, direction }` or `null`.           |
| `mode`           | `client`                  | Set to `server` to provide the sorted page from an API.                                                 |
| `totalItems`     | `0`                       | Full result count for server pagination.                                                                |
| `variant`        | `outlined`                | Set to `elevated` for the thicker bottom edge used by elevated cards.                                   |
| `density`        | `comfortable`             | Set to `compact` to reduce body-row padding.                                                            |
| `striped`        | `false`                   | Applies an alternate background to even rows.                                                           |
| `loading`        | `false`                   | Marks the table busy and shows the loading message in the body.                                         |
| `loadingText`    | `Loading rows…`           | Message while loading.                                                                                  |
| `emptyText`      | `No rows to display.`     | Message when there are no rows to render.                                                               |

The optional `stateChange` output emits the complete state after a user sorts or changes page. Sorting cycles ascending, descending, and unsorted and returns to page 1. Client mode sorts a copy before taking the page slice. Missing values sort last in both directions. When the item count shrinks, the displayed page is clamped to the available range. Reset the bound page when your application changes filters or page size and needs the requested state to follow.

In server mode, fetch from the page and sort in `state`, pass the resulting rows in server order, and keep the last known `totalItems` while fetching the next page. Pagination uses the library's existing controls. Load Material Symbols Rounded as described in the [Icon README](../icon/README.md) for the pagination glyphs.

## Columns and cell templates

Each column has a `key` and `header`. The key doubles as the row property used for display. Use `value: (row) => ...` to read or derive another property. Set `sortable: true` to enable sorting and use `sortValue` when the sort key differs from the displayed value. Client sorting supports strings, finite numbers, dates, and booleans. `align` accepts `start`, `center`, or `end`.

Import `TableCellDirective` alongside `TableComponent` for custom content. For example, expose the stock column as `stockColumn` and use it in both `columns` and the template.

```html
<kin-table caption="Desk supply inventory" [rows]="rows" [columns]="columns">
  <ng-template [kinTableCell]="stockColumn" let-row>
    {{ row.stock === 0 ? 'Out of stock' : row.stock }}
  </ng-template>
</kin-table>
```

The template gets a typed row via `let-row` and the resolved cell value via `let-value="value"`.

## Expandable rows

Import `TableRowDetailsDirective` alongside `TableComponent`. Add a direct child template and bind the row collection to `[kinTableRowDetails]` for a typed `let-row` context.

```html
<kin-table caption="Desk supply inventory" [rows]="rows" [columns]="columns" [rowKey]="rowKey">
  <ng-template [kinTableRowDetails]="rows" let-row>
    <p>{{ row.stock }} units in stock</p>
  </ng-template>
</kin-table>
```

Each row gets a Details button with an expanded state. Provide `[rowDetailLabel]` to use a descriptive item name in place of the row number. Several rows can be open at once. Expansion follows row identity through client sorting and pagination. Use `rowKey` to retain expansion when refreshing rows with new objects. Rows removed from the input lose their expansion state. The Details button and `rowActivate` can be used together.

## Interactive rows

Bind `[rowActionLabel]` to a function such as `(row: Item) => 'Check stock for ' + row.name`. Click the row or activate its action button with Enter or Space. Handle `(rowActivate)` to receive the row. A row highlights when hovered or when one of its controls receives focus. Links and buttons inside custom cells keep their own actions.

## Styling and accessibility

Override these CSS custom properties on the table or an ancestor.

| Token                              | Default                            |
| ---------------------------------- | ---------------------------------- |
| `--kin-table-border-color`         | `var(--kin-color-outline-variant)` |
| `--kin-table-border-radius`        | `var(--radius-base)`               |
| `--kin-table-header-background`    | `var(--kin-color-surface-muted)`   |
| `--kin-table-stripe-background`    | `var(--kin-color-surface-muted)`   |
| `--kin-table-row-hover-background` | `var(--kin-color-surface-active)`  |
| `--kin-table-cell-padding-inline`  | `var(--space-4)`                   |
| `--kin-table-cell-padding-block`   | `var(--space-3)`                   |
| `--kin-table-font-size`            | `var(--font-size-sm)`              |
| `--kin-table-min-width`            | `0`                                |

The component uses a native table, column headings, and sort buttons. The active heading exposes its sort order with `aria-sort`. Tab to the named scroll area and use the arrow keys to scroll a wide table. Enter or Space activates the focused sort or pagination button. Give interactive controls in custom cells an accessible name and preserve their keyboard focus indicator.
