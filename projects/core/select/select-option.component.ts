import {
  ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation,
  booleanAttribute, computed, inject, input, signal,
} from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';
import { KinSelectOptionGroupComponent } from './select-option-group';
import { KIN_SELECT } from './select.token';

let nextOptionId = 0;

@Component({
  selector: 'kin-select-option',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [IconComponent],
  host: {
    class: 'kin-select-option',
    role: 'option',
    '[id]': 'id',
    '[hidden]': '!isVisible()',
    '[class.kin-select-option--active]': 'active()',
    '[class.kin-select-option--selected]': 'isSelected()',
    '[class.kin-select-option--disabled]': 'isDisabled()',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-disabled]': 'isDisabled() || null',
    '(click)': 'select()',
  },
  templateUrl: './select-option.component.html',
  styleUrl: './select-option.component.scss',
})
export class KinSelectOptionComponent {
  private readonly selectContext = inject(KIN_SELECT, { optional: true });
  private readonly group = inject(KinSelectOptionGroupComponent, { optional: true });
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly id = `kin-select-option-${++nextOptionId}`;
  readonly value = input.required<unknown>();
  readonly label = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly isDisabled = computed(() => this.disabled() || this.group?.disabled() === true);
  readonly isSelected = computed(() => this.selectContext?.isSelected(this.value()) ?? false);
  protected readonly isMulti = computed(() => this.selectContext?.mode() === 'multi');
  protected readonly isVisible = computed(() => this.selectContext?.isOptionVisible(this.getLabel()) ?? true);
  protected readonly active = signal(false);

  getLabel(): string {
    return this.label()
      || this.element.querySelector('.kin-select-option__content')?.textContent?.trim()
      || String(this.value());
  }

  setActive(active: boolean): void {
    this.active.set(active);
  }

  scrollIntoView(): void {
    this.element.scrollIntoView?.({ block: 'nearest' });
  }

  select(): void {
    if (this.isDisabled()) return;
    this.selectContext?.selectOption(this.value(), !this.isMulti() || !this.isSelected());
  }
}
