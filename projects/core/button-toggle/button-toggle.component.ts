import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { ButtonToggleGroupComponent } from './button-toggle-group.component';

/** One option in a `kin-button-toggle-group`. Its content is the label. */
@Component({
  selector: 'kin-button-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './button-toggle.component.html',
  host: { '[class]': 'hostClasses()' },
})
export class ButtonToggleComponent {
  protected readonly group = inject(ButtonToggleGroupComponent);

  /** What the group's value holds when this toggle is on. */
  readonly value = input.required<unknown>();
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Accessible name. Required when the content is only an icon. */
  readonly ariaLabel = input<string | undefined>(undefined);

  protected readonly selected = computed(() => this.group.isSelected(this.value()));
  protected readonly isDisabled = computed(() => this.disabled() || this.group.isDisabled());

  protected readonly hostClasses = computed(() => {
    const classes = ['kin-button-toggle'];
    if (this.selected()) classes.push('kin-button-toggle--selected');
    if (this.isDisabled()) classes.push('kin-button-toggle--disabled');
    return classes.join(' ');
  });

  protected onChange(event: Event): void {
    this.group.select(this.value(), (event.target as HTMLInputElement).checked);
  }
}
