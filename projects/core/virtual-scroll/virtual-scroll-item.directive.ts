import { Directive, TemplateRef, TrackByFunction, inject, input } from '@angular/core';

interface VirtualScrollItemContext<T> {
  $implicit: T;
  index: number;
}

@Directive({ selector: '[kinVirtualScrollItem]' })
export class VirtualScrollItemDirective<T> {
  readonly kinVirtualScrollItemOf = input.required<readonly T[]>();
  readonly kinVirtualScrollItemTrackBy = input<TrackByFunction<T>>();
  readonly template = inject<TemplateRef<VirtualScrollItemContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _directive: VirtualScrollItemDirective<T>,
    _context: unknown,
  ): _context is VirtualScrollItemContext<T> {
    return true;
  }
}
