import {
  afterNextRender,
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  Injector,
  inject,
  input,
  output,
  computed,
  ViewEncapsulation,
} from '@angular/core';
import { FocusMonitor } from '@angular/cdk/a11y';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'kin-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'kin-pagination',
  },
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
  imports: [IconComponent, ButtonComponent],
})
export class PaginationComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly focusMonitor = inject(FocusMonitor);

  readonly ariaLabel = input('Pagination');
  currentPage = input(1);
  totalItems = input.required<number>();
  pageSize = input(10);
  maxItemsCount = input(5);
  showFirstLastPageArrow = input(false);
  showEllipsis = input(false);

  pageChange = output<number>();

  totalPages = computed(() => {
    return Math.max(1, Math.ceil(this.totalItems() / this.pageSize()));
  });

  pages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();

    if (this.showEllipsis()) {
      return this.paginationWithEllipsis(total, current);
    }

    const maxItems = this.maxItemsCount();

    const allPages = Array.from({ length: total }, (_, i) => i + 1);

    if (total <= maxItems) {
      return allPages;
    }

    if (current > Math.ceil(this.maxItemsCount() / 2)) {
      let startIndex = allPages.indexOf(current) - Math.floor(this.maxItemsCount() / 2);
      const lastIndex = Math.min(startIndex + this.maxItemsCount(), total);
      if (lastIndex - startIndex <= this.maxItemsCount()) {
        startIndex -= this.maxItemsCount() - (lastIndex - startIndex);
      }

      return allPages.slice(startIndex, lastIndex);
    }
    const leftRange = Array.from({ length: maxItems }, (_, i) => i + 1);
    return [...leftRange];
  });

  paginationWithEllipsis(total: number, current: number) {
    const siblings = 1;

    // The total number of items to show is:
    // siblings * 2 + 1 (for current) + 2 (first and last) + 2 (ellipses)
    const maxItems = siblings * 2 + 5;

    if (total <= maxItems) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(current - siblings, 1);
    const rightSiblingIndex = Math.min(current + siblings, total);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < total - 1;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblings;
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, '...', total];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblings;
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => total - rightItemCount + i + 1,
      );
      return [1, '...', ...rightRange];
    }

    const middleRange = Array.from(
      { length: rightSiblingIndex - leftSiblingIndex + 1 },
      (_, i) => leftSiblingIndex + i,
    );
    return [1, '...', ...middleRange, '...', total];
  }

  goToPage(page: number | string, event?: MouseEvent) {
    if (
      typeof page === 'number' &&
      page >= 1 &&
      page <= this.totalPages() &&
      page !== this.currentPage()
    ) {
      const host = this.host.nativeElement;
      const document = host.ownerDocument;
      const focused = document.activeElement;
      this.pageChange.emit(page);

      if (focused && event?.currentTarget === focused) {
        afterNextRender(
          () => {
            // A boundary control can become disabled as soon as its page is selected.
            if (document.activeElement === focused && !focused.matches(':disabled')) return;
            if (document.activeElement !== document.body && document.activeElement !== focused)
              return;

            const current = host.querySelector<HTMLButtonElement>('button[aria-current="page"]');
            if (current)
              this.focusMonitor.focusVia(current, event.detail === 0 ? 'keyboard' : 'mouse');
          },
          { injector: this.injector },
        );
      }
    }
  }
}
