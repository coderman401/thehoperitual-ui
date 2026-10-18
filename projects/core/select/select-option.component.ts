import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { KIN_SELECT } from './select.token';
import { CheckboxComponent } from '@kinetic-ui/core/checkbox';

@Component({
  selector: 'kin-select-option',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckboxComponent],
  host: { 
    '[class]': 'hostClasses()',
    '[attr.role]': '"option"',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-disabled]': 'disabled()',
    '(click)': 'onClick($event)'
  },
  templateUrl: './select-option.component.html',
  styleUrls: ['./select-option.component.scss'],
})
export class KinSelectOptionComponent {
  private readonly select = inject(KIN_SELECT, { optional: true });

  readonly value = input.required<any>();
  readonly label = input<string>(''); // Used for displaying the value in the trigger when selected
  readonly disabled = input<boolean>(false);

  readonly isSelected = computed(() => {
    if (this.select) {
      return this.select.isSelected(this.value());
    }
    return false;
  });

  readonly isMulti = computed(() => {
    return this.select?.mode() === 'multi';
  });

  readonly hostClasses = computed(() => {
    return [
      'kin-select-option',
      this.isSelected() ? 'kin-select-option--selected' : '',
      this.disabled() ? 'kin-select-option--disabled' : '',
    ].filter(Boolean).join(' ');
  });

  onClick(event: Event) {
    if (this.disabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (this.select) {
      // For multi-select, toggle. For single, just select (it closes panel which is handled by parent)
      const nextSelected = this.isMulti() ? !this.isSelected() : true;
      this.select.selectOption(this.value(), nextSelected);
    }
  }
}
