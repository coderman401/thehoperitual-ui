import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  TemplateRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { SpinnerComponent } from '@thehoperitual/ui/progress';

@Component({
  selector: 'kin-infinite-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, SpinnerComponent],
  templateUrl: './infinite-scroll.component.html',
  styleUrl: './infinite-scroll.component.scss',
})
export class InfiniteScrollComponent {
  readonly loading = input(false);
  readonly hasMore = input(true);
  readonly autoLoad = input(true);
  readonly scrollRoot = input<HTMLElement | null>(null);
  readonly loadDistance = input(120);
  readonly loader = input<TemplateRef<unknown>>();
  readonly loadingLabel = input('Loading more items…');
  readonly loadMoreLabel = input('Load more');
  readonly endLabel = input('All items loaded');
  readonly loadMore = output<void>();

  protected readonly buttonFocused = signal(false);
  protected readonly canLoad = computed(() => this.hasMore() && !this.loading());

  private readonly sentinel = viewChild.required<ElementRef<HTMLElement>>('sentinel');
  private readonly injector = inject(Injector);
  private requestIssued = false;

  constructor() {
    afterRenderEffect({
      read: (onCleanup) => {
        if (!this.autoLoad() || !this.canLoad() || this.buttonFocused()) return;
        if (typeof IntersectionObserver === 'undefined') return;

        const distance = this.loadDistance();
        const bottomMargin = Number.isFinite(distance) ? Math.max(0, distance) : 0;
        let active = true;
        const observer = new IntersectionObserver(
          (entries) => {
            if (
              active &&
              this.autoLoad() &&
              !this.buttonFocused() &&
              entries.at(-1)?.isIntersecting
            ) {
              this.requestMore();
            }
          },
          { root: this.scrollRoot(), rootMargin: `0px 0px ${bottomMargin}px 0px` },
        );

        observer.observe(this.sentinel().nativeElement);
        onCleanup(() => {
          active = false;
          observer.disconnect();
        });
      },
    });
  }

  protected requestMore(): void {
    if (!this.canLoad() || this.requestIssued) return;

    this.requestIssued = true;
    afterNextRender({ read: () => (this.requestIssued = false) }, { injector: this.injector });
    this.loadMore.emit();
  }
}
