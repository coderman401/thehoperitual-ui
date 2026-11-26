import type { ApiProperty } from '../../shared/api-table/api-table';

export const INPUTS: ApiProperty[] = [
  {
    name: 'rowActionLabel',
    type: '(row: T) => string',
    description:
      'Enables interactive rows and provides a visible label for each row action button.',
  },
  {
    name: 'rowDetailLabel',
    type: '(row: T) => string',
    description:
      'Names the row in the Details button’s accessible label. Defaults to the row number.',
  },
  {
    name: 'variant',
    type: 'TableVariant',
    default: "'outlined'",
    description: 'Uses a flat outline or the thicker bottom edge of an elevated card.',
  },
  { name: 'caption', type: 'string', description: 'Required. Visible and accessible table name.' },
  {
    name: 'rows',
    type: 'readonly T[]',
    description: 'Required. All rows in client mode or the active page in server mode.',
  },
  {
    name: 'columns',
    type: 'readonly TableColumn<T>[]',
    description: 'Required. Ordered columns with unique keys.',
  },
  {
    name: 'rowKey',
    type: '(row: T) => string | number',
    default: 'Row identity',
    description: 'Stable key for retaining DOM identity as rows move or reload.',
  },
  {
    name: 'pageSize',
    type: 'number',
    default: '0',
    description: 'Rows per page. Zero disables pagination.',
  },
  {
    name: 'mode',
    type: "'client' | 'server'",
    default: "'client'",
    description: 'Selects where sorting and pagination happen.',
  },
  {
    name: 'totalItems',
    type: 'number',
    default: '0',
    description: 'Total across all pages. Used for server pagination.',
  },
  {
    name: 'state',
    type: 'TableState',
    default: '{ page: 1, sort: null }',
    description: 'Two-way model with a one-based page and optional sort.',
  },
  {
    name: 'density',
    type: 'TableDensity',
    default: "'comfortable'",
    description: 'Use compact for tighter body rows.',
  },
  {
    name: 'striped',
    type: 'boolean',
    default: 'false',
    description: 'Applies alternating row backgrounds.',
  },
  {
    name: 'loading',
    type: 'boolean',
    default: 'false',
    description: 'Shows a busy state while fetching rows.',
  },
  {
    name: 'loadingText',
    type: 'string',
    default: "'Loading rows…'",
    description: 'Message shown while loading.',
  },
  {
    name: 'emptyText',
    type: 'string',
    default: "'No rows to display.'",
    description: 'Message shown when the table has no rows.',
  },
];

export const OUTPUTS: ApiProperty[] = [
  {
    name: 'rowActivate',
    type: 'T',
    description: 'Emits the row when its action button is activated or the row is clicked.',
  },
  {
    name: 'stateChange',
    type: 'TableState',
    description:
      'Emits the complete state when the user sorts or changes page. Sorting resets the page to 1.',
  },
];

export const COLUMN_OPTIONS: ApiProperty[] = [
  {
    name: 'key',
    type: 'string',
    description: 'Required. Unique column key and default property name on each row.',
  },
  { name: 'header', type: 'string', description: 'Required. Visible column heading.' },
  {
    name: 'align',
    type: "'start' | 'center' | 'end'",
    default: "'start'",
    description: 'Alignment for the heading and cells. Use end for numeric values.',
  },
  {
    name: 'sortable',
    type: 'boolean',
    default: 'false',
    description: 'Adds a header button that cycles ascending, descending, and unsorted.',
  },
  {
    name: 'value',
    type: '(row: T) => unknown',
    description: 'Overrides the value read from the row for display and default sorting.',
  },
  {
    name: 'sortValue',
    type: '(row: T) => string | number | Date | boolean | null | undefined',
    description: 'Overrides the value used for client sorting.',
  },
];

export const TYPES: ApiProperty[] = [
  {
    name: 'TableVariant',
    type: "'outlined' | 'elevated'",
    description: 'Visual treatment of the table frame.',
  },
  {
    name: 'TableState',
    type: '{ page: number; sort: TableSort | null }',
    description: 'Current page and sort.',
  },
  {
    name: 'TableSort',
    type: "{ column: string; direction: 'asc' | 'desc' }",
    description: 'Sort direction and column key.',
  },
  {
    name: 'TableDensity',
    type: "'compact' | 'comfortable'",
    description: 'Vertical spacing of body rows.',
  },
  {
    name: 'TableCellContext<T>',
    type: '{ $implicit: T; value: unknown }',
    description: 'The row and resolved value available inside a custom cell template.',
  },
];

export const CSS_TOKENS: ApiProperty[] = [
  {
    name: '--kin-table-row-hover-background',
    type: '<color>',
    default: 'var(--kin-color-surface-active)',
    description: 'Background of actionable or expandable rows on hover or focus.',
  },
  {
    name: '--kin-table-border-color',
    type: '<color>',
    default: 'var(--kin-color-outline-variant)',
    description: 'Outline, row dividers, and footer separator.',
  },
  {
    name: '--kin-table-border-radius',
    type: '<length>',
    default: 'var(--radius-base)',
    description: 'Corner radius of the table frame.',
  },
  {
    name: '--kin-table-header-background',
    type: '<color>',
    default: 'var(--kin-color-surface-muted)',
    description: 'Column heading background.',
  },
  {
    name: '--kin-table-stripe-background',
    type: '<color>',
    default: 'var(--kin-color-surface-muted)',
    description: 'Background of even rows when striped.',
  },
  {
    name: '--kin-table-cell-padding-inline',
    type: '<length>',
    default: 'var(--space-4)',
    description: 'Horizontal inset for table content.',
  },
  {
    name: '--kin-table-cell-padding-block',
    type: '<length>',
    default: 'var(--space-3)',
    description: 'Vertical inset for comfortable rows and plain headers.',
  },
  {
    name: '--kin-table-font-size',
    type: '<length>',
    default: 'var(--font-size-sm)',
    description: 'Text size for cells and headers.',
  },
  {
    name: '--kin-table-min-width',
    type: '<length>',
    default: '0',
    description: 'Minimum width of the table before it scrolls horizontally.',
  },
];
