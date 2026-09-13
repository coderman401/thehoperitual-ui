import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  computed,
  contentChildren,
  inject,
  input,
  effect,
  signal,
  ViewEncapsulation,
  OnDestroy,
  AfterViewInit,
  NgZone,
  ViewChild,
} from '@angular/core';
import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';

// ── Tabs Container ────────────────────────────────────────────────────────
@Component({
  selector: 'kin-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [Tabs],
  host: {
    '[class.kin-tabs]': 'true',
  },
  template: `<ng-content></ng-content>`,
  styleUrls: ['./tabs.component.scss'],
})
export class KinTabsComponent {}

// ── Tab Item ──────────────────────────────────────────────────────────────
@Component({
  selector: 'button[kin-tab], a[kin-tab], kin-tab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: Tab,
      inputs: ['value', 'disabled', 'id'],
    },
  ],
  host: {
    '[class.kin-tab]': 'true',
    // We can read the disabled state from the injected Tab to style it
    '[class.kin-tab--disabled]': 'tab.disabled()',
    // And selected state from aria-selected which is applied by the Tab directive,
    // but applying our own class makes styling easier.
    '[class.kin-tab--selected]': 'tab.selected()',
  },
  template: `<ng-content></ng-content>`,
})
export class KinTabComponent {
  readonly tab = inject(Tab);
  readonly elementRef = inject(ElementRef<HTMLElement>);
}

// ── Tab List ──────────────────────────────────────────────────────────────
export type TabVariant = 'default' | 'segmented';
export type TabSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'kin-tab-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: TabList,
      inputs: ['orientation', 'wrap', 'softDisabled', 'focusMode', 'selectionMode', 'selectedTab', 'disabled'],
      outputs: ['selectedTabChange'],
    },
  ],
  host: {
    '[class.kin-tab-list]': 'true',
    '[class.kin-tab-list--segmented]': 'variant() === "segmented"',
    '[class.kin-tab-list--default]': 'variant() === "default"',
    '[class.kin-tab-list--sm]': 'size() === "sm"',
    '[class.kin-tab-list--md]': 'size() === "md"',
    '[class.kin-tab-list--lg]': 'size() === "lg"',
    '[class.kin-tab-list--align-start]': 'align() === "start"',
    '[class.kin-tab-list--align-center]': 'align() === "center"',
    '[class.kin-tab-list--align-end]': 'align() === "end"',
    '[class.kin-tab-list--stretch]': 'stretch()',
  },
  template: `
    <div class="kin-tab-list__wrapper">
      @if (hasScrollableContent()) {
        <button class="kin-tab-list__pagination kin-tab-list__pagination--left" [disabled]="!canScrollLeft()" (click)="scroll('left')" tabindex="-1" aria-hidden="true">
          <span class="material-symbols-rounded">chevron_left</span>
        </button>
      }
      <div class="kin-tab-list__scroll-container" #scrollContainer (scroll)="checkScroll()">
        <div class="kin-tab-list__flex-container" #flexContainer>
          <ng-content></ng-content>
          <div class="kin-tab-list__indicator" [style.transform]="indicatorTransform()" [style.width.px]="indicatorWidth()"></div>
        </div>
      </div>
      @if (hasScrollableContent()) {
        <button class="kin-tab-list__pagination kin-tab-list__pagination--right" [disabled]="!canScrollRight()" (click)="scroll('right')" tabindex="-1" aria-hidden="true">
          <span class="material-symbols-rounded">chevron_right</span>
        </button>
      }
    </div>
  `,
})
export class KinTabListComponent implements AfterViewInit, OnDestroy {
  readonly variant = input<TabVariant>('default');
  readonly size = input<TabSize>('md');
  readonly align = input<'start' | 'center' | 'end'>('start');
  readonly stretch = input<boolean>(false);

  readonly tabList = inject(TabList);
  readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly zone = inject(NgZone);

  readonly tabs = contentChildren(KinTabComponent);
  @ViewChild('scrollContainer') scrollContainerRef!: ElementRef<HTMLElement>;
  @ViewChild('flexContainer') flexContainerRef!: ElementRef<HTMLElement>;

  readonly indicatorWidth = signal(0);
  readonly indicatorTransform = signal('translateX(0)');
  
  readonly hasScrollableContent = signal(false);
  readonly canScrollLeft = signal(false);
  readonly canScrollRight = signal(false);

  private resizeObserver?: ResizeObserver;

  constructor() {
    effect(() => {
      // Re-calculate when selectedTab changes or tabs change
      const selectedValue = this.tabList.selectedTab();
      const currentTabs = this.tabs();

      // We must untrack to just trigger the update visually without looping
      this.updateIndicator(selectedValue, currentTabs);
    });
  }

  ngAfterViewInit() {
    // Setup ResizeObserver to handle window resizes or font loading
    this.zone.runOutsideAngular(() => {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateIndicator(this.tabList.selectedTab(), this.tabs());
        this.zone.run(() => this.checkScroll());
      });
      this.resizeObserver.observe(this.elementRef.nativeElement);
      if (this.flexContainerRef) {
        this.resizeObserver.observe(this.flexContainerRef.nativeElement);
      }
    });

    // Check initial scroll state
    setTimeout(() => this.checkScroll());
  }

  checkScroll() {
    const el = this.scrollContainerRef?.nativeElement;
    if (!el) return;

    // Use a 1px tolerance for rounding issues
    const maxScroll = el.scrollWidth - el.clientWidth;
    this.hasScrollableContent.set(maxScroll > 1);
    this.canScrollLeft.set(el.scrollLeft > 1);
    this.canScrollRight.set(Math.ceil(el.scrollLeft) < maxScroll - 1);
  }

  scroll(direction: 'left' | 'right') {
    const el = this.scrollContainerRef?.nativeElement;
    if (!el) return;

    const scrollAmount = Math.max(el.clientWidth * 0.9, 100);
    const target = direction === 'left' ? el.scrollLeft - scrollAmount : el.scrollLeft + scrollAmount;

    el.scrollTo({
      left: target,
      behavior: 'smooth'
    });
  }

  ngOnDestroy() {
    this.resizeObserver?.disconnect();
  }

  private updateIndicator(selectedValue: string | undefined, tabs: readonly KinTabComponent[]) {
    if (!selectedValue || tabs.length === 0) {
      this.indicatorWidth.set(0);
      return;
    }

    // Find the active tab component safely (in case dynamic [value] inputs are not yet resolved)
    const activeTab = tabs.find(t => {
      try {
        return t.tab.value() === selectedValue;
      } catch {
        return false; // NG0950: Input not yet available
      }
    });
    if (!activeTab) {
      this.indicatorWidth.set(0);
      return;
    }

    const hostEl = this.elementRef.nativeElement;
    const tabEl = activeTab.elementRef.nativeElement;

    // Calculate offset relative to the scroll container's content
    // Because TabList could be scrolled, we need the offsetLeft relative to the parent flex container
    const offsetLeft = tabEl.offsetLeft;
    const width = tabEl.offsetWidth;

    this.indicatorWidth.set(width);
    this.indicatorTransform.set(`translateX(${offsetLeft}px)`);
  }
}

// ── Tab Panel ─────────────────────────────────────────────────────────────
@Component({
  selector: 'kin-tab-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: TabPanel,
      inputs: ['value', 'id'],
    },
  ],
  host: {
    '[class.kin-tab-panel]': 'true',
    // Apply animation class when visible
    '[class.kin-tab-panel--visible]': 'tabPanel.visible()',
  },
  template: `<ng-content></ng-content>`,
})
export class KinTabPanelComponent {
  readonly tabPanel = inject(TabPanel);
}

// ── Tab Content (Lazy Loading) ────────────────────────────────────────────
@Directive({
  selector: 'ng-template[kinTabContent]',
  standalone: true,
  hostDirectives: [TabContent],
})
export class KinTabContentDirective {}
