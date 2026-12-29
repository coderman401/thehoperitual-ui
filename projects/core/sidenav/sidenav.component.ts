import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  model,
  untracked,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FocusTrapFactory } from '@angular/cdk/a11y';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Overlay } from '@angular/cdk/overlay';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';

export type SidenavMode = 'auto' | 'side' | 'over';
export type SidenavPosition = 'start' | 'end';
export type SidenavVariant = 'sidebar' | 'floating' | 'inset';
export type SidenavCollapsible = 'icons' | 'offcanvas' | 'none';

/** Keep in step with `$small-screen` in the stylesheet, which does the switching. */
const SMALL_SCREEN = '(max-width: 56rem)';

/** Long enough that a pointer passing over the sidenav does not open it, in ms. */
const HOVER_OPEN_DELAY = 80;
/** Long enough to cut a corner on the way to an item without closing it, in ms. */
const HOVER_CLOSE_DELAY = 250;

/**
 * The page's own navigation. It sits beside the page on wide screens and slides over it on small ones.
 * CSS picks the layout, so prerendered pages are right on first paint. The code here only adds what a
 * panel over the page needs: focus, Escape and scroll handling.
 */
@Component({
  selector: 'kin-sidenav',
  imports: [ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    '(pointerenter)': 'onHover($event, false)',
    '(pointerleave)': 'onHover($event, true)',
  },
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss',
})
export class SidenavComponent {
  private readonly document = inject(DOCUMENT);
  private readonly focusTraps = inject(FocusTrapFactory);
  private readonly overlay = inject(Overlay);
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly smallScreen = toSignal(inject(BreakpointObserver).observe(SMALL_SCREEN));

  /** Accessible name of the navigation, such as "Main". */
  readonly label = input.required<string>();
  /** `side` stays beside the page, `over` slides over it, `auto` picks by screen width. */
  readonly mode = input<SidenavMode>('auto');
  /** Side of the page it sits on. */
  readonly position = input<SidenavPosition>('start');
  /** `sidebar` is flush with the page, `floating` is a detached panel, `inset` frames the page instead. */
  readonly variant = input<SidenavVariant>('sidebar');
  /** What `collapsed` leaves beside the page: `icons`, nothing (`offcanvas`), or everything (`none`). */
  readonly collapsible = input<SidenavCollapsible>('icons');
  /** Beside the page, expand when the pointer enters and collapse when it leaves, as a toggle button would. */
  readonly openOnHover = input(false, { transform: booleanAttribute });
  /** Whether the panel is open while it slides over the page. Goes back to `false` beside the page. */
  readonly opened = model(false);
  /** Whether it is collapsed beside the page. `collapsible` decides what stays visible. */
  readonly collapsed = model(false);

  /** Whether it currently slides over the page. */
  readonly isOver = computed(
    () => this.mode() === 'over' || (this.mode() === 'auto' && this.smallScreen()?.matches === true),
  );
  /** Whether it is open over the page, which makes the page behind it inert. */
  readonly isModal = computed(() => this.isOver() && this.opened());
  /** Whether it is currently collapsed beside the page. */
  readonly isCollapsed = computed(() => this.collapsed() && this.collapsible() !== 'none' && !this.isOver());
  /** Whether it is fully shown, over or beside the page. Bind a toggle button's `aria-expanded` to it. */
  readonly isExpanded = computed(() => (this.isOver() ? this.opened() : !this.isCollapsed()));

  private hoverTimer?: ReturnType<typeof setTimeout>;

  protected readonly hostClasses = computed(() =>
    [
      'kin-sidenav',
      `kin-sidenav--${this.mode()}`,
      `kin-sidenav--${this.position()}`,
      `kin-sidenav--${this.variant()}`,
      this.opened() ? 'kin-sidenav--opened' : '',
      this.collapsed() && this.collapsible() !== 'none' ? `kin-sidenav--collapsed-${this.collapsible()}` : '',
      this.openOnHover() ? 'kin-sidenav--hoverable' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  constructor() {
    // `opened` means nothing beside the page. Resetting it keeps a menu button's `aria-expanded` honest,
    // and stops the panel popping open when a wide window is narrowed again.
    effect(() => {
      if (this.opened() && !this.isOver()) this.opened.set(false);
    });

    inject(DestroyRef).onDestroy(() => clearTimeout(this.hoverTimer));

    afterRenderEffect((onCleanup) => {
      if (this.isModal()) onCleanup(untracked(() => this.holdFocus()));
    });
  }

  close(): void {
    this.opened.set(false);
  }

  /** Opens or closes it over the page, and collapses or expands it beside the page. */
  toggle(): void {
    (this.isOver() ? this.opened : this.collapsed).update((value) => !value);
  }

  /** Called by items: picking a page closes the panel, and does nothing beside the page. */
  itemChosen(): void {
    if (this.isModal()) this.close();
  }

  protected onEscape(event: Event): void {
    if (!this.isModal() || event.defaultPrevented) return;
    event.preventDefault();
    this.close();
  }

  protected onHover(event: PointerEvent, collapse: boolean): void {
    // A finger has no hover: it would open the panel under the tap that was meant for an icon.
    if (event.pointerType !== 'touch') this.collapseSoon(collapse);
  }

  private collapseSoon(collapse: boolean): void {
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(
      () => {
        if (!this.openOnHover() || this.isOver() || this.collapsible() === 'none') return;
        // Closing would take the element away from someone who is typing in the panel or using a menu opened
        // from it, so check again later.
        const inUse = ':focus-visible, [aria-haspopup][aria-expanded="true"]';
        if (collapse && this.panel().nativeElement.querySelector(inUse)) this.collapseSoon(true);
        else this.collapsed.set(collapse);
      },
      collapse ? HOVER_CLOSE_DELAY : HOVER_OPEN_DELAY,
    );
  }

  /** Keeps focus in the panel and the page still. Returns a function that undoes both. */
  private holdFocus(): () => void {
    const panel = this.panel().nativeElement;
    const opener = this.document.activeElement as HTMLElement | null;
    const trap = this.focusTraps.create(panel);
    const pageScroll = this.overlay.scrollStrategies.block();
    pageScroll.enable();

    const current = panel.querySelector<HTMLElement>('.kin-sidenav-item[aria-current="page"]');
    if (current) current.focus();
    else trap.focusInitialElement();

    return () => {
      trap.destroy();
      pageScroll.disable();
      // Leave focus alone if the app already moved it, or if the panel is still visible beside the page.
      const active = this.document.activeElement;
      const lost = !active || active === this.document.body || panel.contains(active);
      if (lost && this.isOver()) opener?.focus();
    };
  }
}
