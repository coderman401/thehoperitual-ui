import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { Menu, MenuItem } from '@angular/aria/menu';
import { Directionality } from '@angular/cdk/bidi';
import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { DomPortal } from '@angular/cdk/portal';

export type MenuPosition = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
export type MenuSize = 'sm' | 'md' | 'lg';

/** Space between a menu and what opened it, in px (`--space-1`). */
const MENU_GAP = 4;

/** The preferred corner first, then the same corner flipped vertically, horizontally and both. */
function besideTrigger(position: MenuPosition): ConnectedPosition[] {
  const [y, x] = position.split('-') as ['top' | 'bottom', 'start' | 'end'];
  const pair = (originY: 'top' | 'bottom', originX: 'start' | 'end'): ConnectedPosition => ({
    originX,
    originY,
    overlayX: originX,
    overlayY: originY === 'top' ? 'bottom' : 'top',
    offsetY: originY === 'top' ? -MENU_GAP : MENU_GAP,
  });
  const flippedY = y === 'top' ? 'bottom' : 'top';
  const flippedX = x === 'start' ? 'end' : 'start';
  return [pair(y, x), pair(flippedY, x), pair(y, flippedX), pair(flippedY, flippedX)];
}

/**
 * Next to the parent menu, on either side. On a narrow screen neither side fits, so the last two
 * place the menu under or over the item. `inset` is the menu's own border and padding: it lines the
 * first nested item up with its parent, and moves the nested menu clear of the menu it came from.
 */
function besideItem(inset: number, isRtl: boolean): ConnectedPosition[] {
  // CDK does not mirror `offsetX`.
  const outward = (inset + MENU_GAP) * (isRtl ? -1 : 1);
  return [
    { originX: 'end', originY: 'top', overlayX: 'start', overlayY: 'top', offsetX: outward, offsetY: -inset },
    { originX: 'start', originY: 'top', overlayX: 'end', overlayY: 'top', offsetX: -outward, offsetY: -inset },
    { originX: 'end', originY: 'bottom', overlayX: 'start', overlayY: 'bottom', offsetX: outward, offsetY: inset },
    { originX: 'start', originY: 'bottom', overlayX: 'end', overlayY: 'bottom', offsetX: -outward, offsetY: inset },
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
  ];
}

/**
 * A list of actions. Angular Aria owns the roles, keyboard and focus; this component places the
 * menu next to whatever opened it: a `kinMenuTriggerFor` button, or an item's `submenu`.
 */
@Component({
  selector: 'kin-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [{ directive: Menu, inputs: ['id', 'disabled'], outputs: ['itemSelected'] }],
  host: {
    '[class]': 'hostClasses()',
  },
  template: '<ng-content />',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  private readonly menu = inject<Menu<unknown>>(Menu);
  private readonly overlay = inject(Overlay);
  private readonly directionality = inject(Directionality);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Preferred corner of the trigger. Flips when there is no room. Ignored by nested menus. */
  readonly position = input<MenuPosition>('bottom-start');
  /** Item height and text size. A nested menu follows its parent unless it sets `sm` or `lg`. */
  readonly size = input<MenuSize>('md');

  private readonly isNested = computed(() => this.menu.parent() instanceof MenuItem);

  protected readonly hostClasses = computed(() =>
    [
      'kin-menu',
      `kin-menu--${this.size()}`,
      this.isNested() ? 'kin-menu--nested' : '',
      this.menu.parent() && this.menu.visible() ? 'kin-menu--open' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  constructor() {
    effect((onCleanup) => {
      const opener = this.menu.parent();
      if (!opener || !this.menu.visible()) return;
      const overlayRef = untracked(() => this.show(opener));
      onCleanup(() => overlayRef.dispose());
    });
  }

  /** Moves this element into an overlay. Disposing the overlay puts it back. */
  private show(opener: NonNullable<ReturnType<Menu<unknown>['parent']>>): OverlayRef {
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(opener.element)
      .withFlexibleDimensions(false)
      .withViewportMargin(8)
      .withTransformOriginOn('.kin-menu');

    if (opener instanceof MenuItem) {
      const style = getComputedStyle(this.host);
      const inset = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.borderTopWidth) || 0);
      positionStrategy.withPositions(besideItem(inset, this.directionality.value === 'rtl'));
      // Aria closes a menu when focus leaves its element, so a nested menu has to live inside its parent.
      if (opener.parent) {
        positionStrategy.withPopoverLocation({ type: 'parent', element: opener.parent.element });
      }
    } else {
      positionStrategy.withPositions(besideTrigger(this.position()));
    }

    const overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      usePopover: true,
    });
    overlayRef.attach(new DomPortal(this.host));

    // Focus leaving the menu already closes it. This covers touch, where a tap outside may not move focus.
    if (!(opener instanceof MenuItem)) {
      overlayRef.outsidePointerEvents().subscribe((event) => {
        if (!opener.element.contains(event.target as Node)) opener.close();
      });
    }
    return overlayRef;
  }
}
