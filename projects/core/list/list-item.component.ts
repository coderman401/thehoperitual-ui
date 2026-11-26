import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  ViewEncapsulation,
} from '@angular/core';
import { KIN_LIST } from './list.token';
import { CheckboxComponent } from '@thehoperitual/ui/checkbox';
import { RadioButtonComponent } from '@thehoperitual/ui/radio';

@Component({
  selector: 'kin-list-item, a[kin-list-item], button[kin-list-item]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckboxComponent, RadioButtonComponent],
  host: { 
    '[class]': 'hostClasses()',
    '[attr.role]': 'role()',
    '[attr.aria-selected]': 'ariaSelected()',
    '[attr.aria-disabled]': 'isDisabled()',
    '[attr.tabindex]': 'tabIndex()',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
  templateUrl: './list-item.component.html',
  styleUrls: ['./list-item.component.scss'],
})
export class KinListItemComponent {
  private readonly list = inject(KIN_LIST, { optional: true });

  readonly value = input<unknown>();
  readonly disabled = input<boolean>(false);
  readonly selected = input<boolean>(false);
  readonly clickable = input<boolean>(false);
  readonly lines = input<1 | 2 | 3>(1);

  readonly itemClick = output<Event>();

  readonly selectionMode = computed(() => this.list?.selectionMode() ?? 'none');

  readonly isSelected = computed(() => {
    if (this.list && this.selectionMode() !== 'none') {
      return this.list.isSelected(this.value());
    }
    return this.selected();
  });

  readonly isDisabled = computed(() => {
    return this.disabled() || (this.list?.isDisabled() ?? false);
  });

  readonly isInteractive = computed(() => {
    return this.clickable() || this.selectionMode() !== 'none';
  });

  readonly role = computed(() => {
    if (this.selectionMode() !== 'none') return 'option';
    return 'listitem';
  });

  readonly ariaSelected = computed(() => {
    return this.selectionMode() !== 'none' ? this.isSelected() : null;
  });

  readonly tabIndex = computed(() => {
    if (this.isDisabled()) return null;
    return this.isInteractive() ? 0 : null;
  });

  readonly hostClasses = computed(() => {
    return [
      'kin-list-item',
      `kin-list-item--lines-${this.lines()}`,
      this.isInteractive() ? 'kin-list-item--interactive' : '',
      this.isSelected() ? 'kin-list-item--selected' : '',
      this.isDisabled() ? 'kin-list-item--disabled' : '',
    ].filter(Boolean).join(' ');
  });

  onClick(event: Event) {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (this.selectionMode() !== 'none' && this.list && this.value() !== undefined) {
      // Toggle selection for multi, select for single
      const nextSelected = this.selectionMode() === 'multi' ? !this.isSelected() : true;
      this.list.selectItem(this.value(), nextSelected);
    }
    
    this.itemClick.emit(event);
  }

  onKeydown(event: KeyboardEvent) {
    if (this.isDisabled()) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onClick(event);
    }
  }
}
