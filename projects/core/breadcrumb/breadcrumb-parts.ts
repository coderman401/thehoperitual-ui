import { Directive, TemplateRef, booleanAttribute, inject, input } from '@angular/core';

/** One level of the trail. Extend it to pass your own fields to an item template. */
export interface BreadcrumbItem {
  label: string;
  /** Where the crumb links to. A crumb without it is plain text. The last crumb is never a link. */
  href?: string;
  /** Material Symbols name shown before the label. */
  icon?: string;
}

export interface BreadcrumbItemContext<T extends BreadcrumbItem = BreadcrumbItem> {
  $implicit: T;
  index: number;
  first: boolean;
  /** True for the current page. */
  last: boolean;
}

/**
 * Draws every crumb: `<ng-template kinBreadcrumbItem let-item let-last="last">`.
 * Bind the items, `[kinBreadcrumbItem]="trail"`, to type `item` with your own fields.
 */
@Directive({
  selector: 'ng-template[kinBreadcrumbItem]',
})
export class BreadcrumbItemDirective<T extends BreadcrumbItem = BreadcrumbItem> {
  /** Only used to infer the type of `item`. */
  readonly kinBreadcrumbItem = input<readonly T[] | ''>('');
  readonly template = inject<TemplateRef<BreadcrumbItemContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T extends BreadcrumbItem>(
    _directive: BreadcrumbItemDirective<T>,
    context: unknown,
  ): context is BreadcrumbItemContext<T> {
    return true;
  }
}

/** Draws the mark between crumbs: `<ng-template kinBreadcrumbSeparator>`. Hidden from screen readers. */
@Directive({
  selector: 'ng-template[kinBreadcrumbSeparator]',
})
export class BreadcrumbSeparatorDirective {
  readonly template = inject<TemplateRef<void>>(TemplateRef);
}

/**
 * Gives a crumb in an item template the look of a built-in one. Put it on a link, on a button that
 * opens something, or on a span for a crumb that goes nowhere.
 */
@Directive({
  selector: 'a[kinBreadcrumbLink], button[kinBreadcrumbLink], span[kinBreadcrumbLink]',
  host: {
    class: 'kin-breadcrumb__link',
    '[attr.aria-current]': 'current() ? "page" : null',
  },
})
export class BreadcrumbLinkDirective {
  /** Marks the current page, for the eye and for screen readers. */
  readonly current = input(false, { transform: booleanAttribute });
}
