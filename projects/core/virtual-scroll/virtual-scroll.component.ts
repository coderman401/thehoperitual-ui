import {
  CdkFixedSizeVirtualScroll,
  CdkVirtualForOf,
  CdkVirtualScrollViewport,
} from '@angular/cdk/scrolling';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  contentChild,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { VirtualScrollItemDirective } from './virtual-scroll-item.directive';

@Component({
  selector: 'kin-virtual-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkFixedSizeVirtualScroll, CdkVirtualForOf, CdkVirtualScrollViewport, NgTemplateOutlet],
  templateUrl: './virtual-scroll.component.html',
  styleUrl: './virtual-scroll.component.scss',
})
export class VirtualScrollComponent {
  readonly label = input.required<string>();
  readonly itemSize = input(48);
  readonly scrolledIndexChange = output<number>();

  protected readonly row = contentChild.required<VirtualScrollItemDirective<unknown>>(
    VirtualScrollItemDirective,
  );
  private readonly viewport = viewChild.required(CdkVirtualScrollViewport);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender({
      read: () => {
        const viewport = this.viewport();
        const observer = new ResizeObserver(() => viewport.checkViewportSize());
        observer.observe(viewport.elementRef.nativeElement);
        destroyRef.onDestroy(() => observer.disconnect());
      },
    });
  }

  scrollToIndex(index: number): void {
    if (
      Number.isInteger(index) &&
      index >= 0 &&
      index < this.row().kinVirtualScrollItemOf().length
    ) {
      this.viewport().scrollToIndex(index, 'instant');
    }
  }
}
