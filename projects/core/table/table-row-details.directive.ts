import { Directive, TemplateRef, inject, input } from '@angular/core';

@Directive({
  selector: 'ng-template[kinTableRowDetails]',
})
export class TableRowDetailsDirective<T extends object> {
  readonly kinTableRowDetails = input.required<readonly T[]>();
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);

  static ngTemplateContextGuard<T extends object>(
    _directive: TableRowDetailsDirective<T>,
    context: unknown,
  ): context is { $implicit: T } {
    return true;
  }
}
