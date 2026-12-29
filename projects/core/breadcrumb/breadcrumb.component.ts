import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  contentChild,
  input,
} from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';
import {
  BreadcrumbItem,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbSeparatorDirective,
} from './breadcrumb-parts';

export type BreadcrumbSize = 'sm' | 'md' | 'lg';

/** The path from the top of the site to the current page, which is the last item. */
@Component({
  selector: 'kin-breadcrumb',
  imports: [NgTemplateOutlet, IconComponent, BreadcrumbLinkDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'hostClasses()' },
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
})
export class BreadcrumbComponent<T extends BreadcrumbItem = BreadcrumbItem> {
  /** The trail, from the top level to the current page. */
  readonly items = input.required<readonly T[]>();
  /** Text between crumbs, such as `/`. Empty shows a chevron. */
  readonly separator = input('');
  readonly size = input<BreadcrumbSize>('md');
  /** Name of the navigation landmark. Set it when a page has more than one breadcrumb. */
  readonly ariaLabel = input('Breadcrumb');

  protected readonly itemTemplate =
    contentChild<BreadcrumbItemDirective<T>>(BreadcrumbItemDirective);
  protected readonly separatorTemplate = contentChild(BreadcrumbSeparatorDirective);

  protected readonly hostClasses = computed(() => `kin-breadcrumb kin-breadcrumb--${this.size()}`);
}
