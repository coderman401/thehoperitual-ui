import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';
import { KinTooltipDirective } from '@thehoperitual/ui/tooltip';
import { SidenavComponent } from './sidenav.component';

/** One destination in a `kin-sidenav`. The item with `aria-current="page"` is shown as the current page. */
@Component({
  selector: 'a[kinSidenavItem], button[kinSidenavItem]',
  imports: [IconComponent, KinTooltipDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'kin-sidenav-item',
    '[attr.type]': 'isLink ? null : "button"',
    '[attr.disabled]': '!isLink && disabled() ? "" : null',
    '[attr.aria-disabled]': 'isLink && disabled() ? "true" : null',
    '[attr.tabindex]': 'isLink && disabled() ? -1 : null',
    '(click)': 'onClick()',
    '(focus)': 'onFocus()',
    '(blur)': 'tooltip()?.hide()',
  },
  templateUrl: './sidenav-item.component.html',
})
export class SidenavItemComponent {
  protected readonly sidenav = inject(SidenavComponent, { optional: true });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');
  protected readonly tooltip = viewChild(KinTooltipDirective);

  /** Material Symbols name. Needed if the sidenav can collapse, since only the icon stays visible. */
  readonly icon = input('');
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly isLink = this.host.tagName === 'A';
  protected readonly hasTooltip = computed(
    () => !!this.sidenav?.isCollapsed() && this.sidenav.collapsible() === 'icons',
  );
  protected readonly labelText = signal('');

  constructor() {
    afterRenderEffect(() => {
      if (this.hasTooltip()) this.labelText.set(this.label().nativeElement.textContent?.trim() ?? '');
    });
  }

  protected onClick(): void {
    // An item that opens a menu has not picked a page yet.
    if (!this.host.hasAttribute('aria-haspopup')) this.sidenav?.itemChosen();
  }

  protected onFocus(): void {
    if (this.host.matches(':focus-visible')) this.tooltip()?.show();
  }
}
