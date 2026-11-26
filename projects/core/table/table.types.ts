export type TableDensity = 'compact' | 'comfortable';
export type TableVariant = 'outlined' | 'elevated';

export interface TableSort {
  readonly column: string;
  readonly direction: 'asc' | 'desc';
}

export interface TableState {
  readonly page: number;
  readonly sort: TableSort | null;
}

export interface TableColumn<T extends object> {
  readonly key: string;
  readonly header: string;
  readonly align?: 'start' | 'center' | 'end';
  readonly sortable?: boolean;
  readonly value?: (row: T) => unknown;
  readonly sortValue?: (row: T) => string | number | Date | boolean | null | undefined;
}

export interface TableCellContext<T extends object> {
  readonly $implicit: T;
  readonly value: unknown;
}
