import { Directive, TemplateRef, inject, input } from '@angular/core';
import type { TableCellContext, TableColumn } from './table.types';

@Directive({
  selector: 'ng-template[kinTableCell]',
})
export class TableCellDirective<T extends object> {
  readonly kinTableCell = input.required<TableColumn<T>>();
  readonly template = inject<TemplateRef<TableCellContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T extends object>(
    _directive: TableCellDirective<T>,
    context: unknown,
  ): context is TableCellContext<T> {
    return true;
  }
}
