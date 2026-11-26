import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  LOCALE_ID,
  computed,
  contentChild,
  contentChildren,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { PaginationComponent } from '@thehoperitual/ui/pagination';
import { TableCellDirective } from './table-cell.directive';
import { TableRowDetailsDirective } from './table-row-details.directive';
import type { TableColumn, TableDensity, TableSort, TableState, TableVariant } from './table.types';

@Component({
  selector: 'kin-table',
  imports: [NgTemplateOutlet, ButtonComponent, PaginationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  host: {
    '[class.kin-table--elevated]': 'variant() === "elevated"',
    '[class.kin-table--compact]': 'density() === "compact"',
    '[class.kin-table--striped]': 'striped()',
  },
})
export class TableComponent<T extends object> {
  readonly caption = input.required<string>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly rows = input.required<readonly T[]>();
  readonly variant = input<TableVariant>('outlined');
  readonly density = input<TableDensity>('comfortable');
  readonly striped = input(false);
  readonly emptyText = input('No rows to display.');
  readonly loading = input(false);
  readonly loadingText = input('Loading rows…');
  readonly pageSize = input(0);
  readonly mode = input<'client' | 'server'>('client');
  readonly totalItems = input(0);
  readonly rowKey = input<(row: T) => string | number>();
  readonly rowActionLabel = input<(row: T) => string>();
  readonly rowDetailLabel = input<(row: T) => string>();
  readonly rowActivate = output<T>();
  readonly state = model<TableState>({ page: 1, sort: null });

  private readonly cellTemplates = contentChildren<TableCellDirective<T>>(TableCellDirective);
  protected readonly rowDetails =
    contentChild<TableRowDetailsDirective<T>>(TableRowDetailsDirective);
  private readonly collator = new Intl.Collator(inject(LOCALE_ID), {
    numeric: true,
    sensitivity: 'base',
  });

  protected readonly displayColumns = computed(() => {
    const templates = new Map(
      this.cellTemplates().map((cell) => [cell.kinTableCell().key, cell.template]),
    );
    return this.columns().map((column) => ({ column, template: templates.get(column.key) }));
  });

  private readonly sortedColumn = computed(() =>
    this.columns().find(({ key, sortable }) => sortable && key === this.state().sort?.column),
  );
  protected readonly sort = computed(() => (this.sortedColumn() ? this.state().sort : null));

  protected readonly itemsPerPage = computed(() => normalizeCount(this.pageSize()));
  protected readonly itemCount = computed(() =>
    this.mode() === 'server' && this.itemsPerPage()
      ? normalizeCount(this.totalItems())
      : this.rows().length,
  );

  protected readonly page = computed(() => {
    const size = this.itemsPerPage();
    const lastPage = size > 0 ? Math.max(1, Math.ceil(this.itemCount() / size)) : 1;
    return Math.min(Math.max(1, normalizeCount(this.state().page)), lastPage);
  });

  private readonly sortedRows = computed(() => {
    const rows = this.rows();
    const sort = this.sort();
    const column = this.sortedColumn();
    if (this.mode() === 'server' || !sort || !column) return rows;

    return rows
      .map((row) => ({
        row,
        value: sortKey(column.sortValue ? column.sortValue(row) : this.cellValue(row, column)),
      }))
      .sort((first, second) => this.compare(first.value, second.value, sort.direction))
      .map(({ row }) => row);
  });

  protected readonly visibleRows = computed(() => {
    if (this.loading()) return [];

    const rows = this.sortedRows();
    const size = this.itemsPerPage();
    if (!size || this.mode() === 'server') return rows;

    const start = (this.page() - 1) * size;
    return rows.slice(start, start + size);
  });

  protected readonly range = computed(() => {
    const start = (this.page() - 1) * this.itemsPerPage();
    const count = this.visibleRows().length;
    return { first: count ? start + 1 : 0, last: count ? start + count : 0 };
  });

  protected readonly identifyRow = (row: T) => this.rowKey()?.(row) ?? row;

  private readonly expandedRows = linkedSignal<
    { rows: readonly T[]; rowKey: ((row: T) => string | number) | undefined },
    ReadonlySet<T | string | number>
  >({
    source: () => ({ rows: this.rows(), rowKey: this.rowKey() }),
    computation: ({ rows, rowKey }, previous) => {
      const expanded = previous?.value;
      if (!expanded?.size) return new Set();
      return new Set(rows.map((row) => rowKey?.(row) ?? row).filter((key) => expanded.has(key)));
    },
  });

  protected isExpanded(row: T): boolean {
    return this.expandedRows().has(this.identifyRow(row));
  }

  protected toggleDetails(row: T): void {
    this.expandedRows.update((expanded) => {
      const next = new Set(expanded);
      const key = this.identifyRow(row);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }

  protected cellValue(row: T, column: TableColumn<T>): unknown {
    return column.value ? column.value(row) : row[column.key as keyof T];
  }

  protected onRowClick(event: MouseEvent, row: T): void {
    const target = event.target;
    const element = event.currentTarget;
    if (
      !this.rowActionLabel() ||
      event.defaultPrevented ||
      !(target instanceof Element) ||
      !(element instanceof HTMLTableRowElement)
    ) {
      return;
    }

    const control = target.closest(
      'a, button, input, select, textarea, label, summary, [contenteditable], [tabindex], [role="button"], [role="link"]',
    );
    if (control && control !== element && element.contains(control)) return;

    const selection = element.ownerDocument.getSelection();
    if (selection?.anchorNode && !selection.isCollapsed && element.contains(selection.anchorNode))
      return;

    this.rowActivate.emit(row);
  }

  protected toggleSort(column: TableColumn<T>): void {
    const sort = this.sort();
    const direction = sort?.column === column.key ? sort.direction : null;
    const nextSort: TableSort | null =
      direction === 'desc'
        ? null
        : { column: column.key, direction: direction === 'asc' ? 'desc' : 'asc' };
    this.state.set({ page: 1, sort: nextSort });
  }

  protected setPage(page: number): void {
    this.state.update((state) => ({ ...state, page }));
  }

  private compare(
    first: string | number | null,
    second: string | number | null,
    direction: TableSort['direction'],
  ): number {
    // Missing values stay at the end in both directions.
    if (first === null || second === null) {
      return Number(first === null) - Number(second === null);
    }

    let order: number;
    if (typeof first === 'number' && typeof second === 'number') {
      order = first - second;
    } else if (typeof first === 'string' && typeof second === 'string') {
      order = this.collator.compare(first, second);
    } else {
      order = typeof first === 'number' ? -1 : 1;
    }
    return direction === 'asc' ? order : -order;
  }
}

function normalizeCount(value: number): number {
  return Number.isFinite(value)
    ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.trunc(value)))
    : 0;
}

function sortKey(value: unknown): string | number | null {
  if (typeof value === 'string') return value;
  if (typeof value === 'boolean') return Number(value);
  const numeric = value instanceof Date ? value.getTime() : value;
  return typeof numeric === 'number' && Number.isFinite(numeric) ? numeric : null;
}
