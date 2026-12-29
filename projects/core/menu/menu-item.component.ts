import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { Menu, MenuItem } from '@angular/aria/menu';
import { IconComponent } from '@thehoperitual/ui/icon';

export type MenuItemColor = 'neutral' | 'danger';

/** One action in a `kin-menu`. Give it a `submenu` to open a nested menu instead. */
@Component({
  selector: 'button[kinMenuItem], a[kinMenuItem]',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [{ directive: MenuItem, inputs: ['id', 'value', 'disabled', 'submenu'] }],
  host: {
    '[class]': 'hostClasses()',
    '[attr.type]': 'isLink ? null : "button"',
    '(keydown.enter)': 'onActivate($event)',
    '(keydown.space)': 'onActivate($event)',
  },
  templateUrl: './menu-item.component.html',
})
export class MenuItemComponent {
  protected readonly item = inject<MenuItem<unknown>>(MenuItem);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');

  /** Material Symbols name shown before the label. */
  readonly icon = input('');
  /** Shortcut shown after the label. Display only: the app handles the keys. */
  readonly shortcut = input('');
  /** Use `danger` for an action that deletes or cannot be undone. */
  readonly color = input<MenuItemColor>('neutral');

  protected readonly isLink = this.host.tagName === 'A';
  protected readonly hostClasses = computed(() => `kin-menu-item kin-menu-item--${this.color()}`);

  constructor() {
    // Type to find matches Aria's `searchTerm`. Read the label each time the menu opens, in case it changed.
    afterRenderEffect(() => {
      if (this.item.parent instanceof Menu) this.item.parent.visible();
      this.item.searchTerm.set(this.label().nativeElement.textContent?.trim() ?? '');
    });
  }

  protected onActivate(event: Event): void {
    // Holding Enter on the trigger moves focus here; the repeated key must not pick this item.
    if ((event as KeyboardEvent).repeat) {
      event.preventDefault();
      return;
    }
    // Aria cancels the key press, which would also stop a link from being followed.
    if (this.isLink && !this.item.disabled() && !this.item.hasPopup()) {
      event.preventDefault();
      event.stopPropagation();
      this.host.click();
    }
  }
}
