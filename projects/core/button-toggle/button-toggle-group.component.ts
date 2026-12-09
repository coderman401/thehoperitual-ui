import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@thehoperitual/ui/core';

export type ButtonToggleColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type ButtonToggleSize = 'sm' | 'md' | 'lg';
export type ButtonToggleVariant = 'outlined' | 'elevated';

let nextId = 0;

/**
 * A row of joined toggles. One toggle can be on (single) or any number (`multiple`).
 *
 * The value is the `value` of the selected toggle, or an array of values with `multiple`.
 */
@Component({
  selector: 'kin-button-toggle-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<ng-content />`,
  styleUrl: './button-toggle.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ButtonToggleGroupComponent),
      multi: true,
    },
  ],
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': 'multiple() ? "group" : "radiogroup"',
  },
})
export class ButtonToggleGroupComponent extends KinFormControl<unknown> {
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly variant = input<ButtonToggleVariant>('outlined');
  readonly color = input<ButtonToggleColor>('primary');
  readonly size = input<ButtonToggleSize>('md');
  readonly fullWidth = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Shared `name` of the native inputs, so the group submits with a form. */
  readonly name = input<string>(`kin-button-toggle-group-${nextId++}`);

  /** The selected value, or an array of values when `multiple` is set. */
  readonly value = model<unknown>(null);

  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  protected readonly hostClasses = computed(() => {
    const classes = [
      'kin-button-toggle-group',
      `kin-button-toggle-group--${this.variant()}`,
      `kin-button-toggle-group--${this.color()}`,
      `kin-button-toggle-group--${this.size()}`,
    ];
    if (this.fullWidth()) classes.push('kin-button-toggle-group--full-width');
    if (this.isDisabled()) classes.push('kin-button-toggle-group--disabled');
    return classes.join(' ');
  });

  private onChange: (value: unknown) => void = () => {};
  private onTouched: () => void = () => {};

  isSelected(toggleValue: unknown): boolean {
    const current = this.value();
    return this.multiple() ? Array.isArray(current) && current.includes(toggleValue) : current === toggleValue;
  }

  /** Called by a toggle when the person turns it on or off. */
  select(toggleValue: unknown, selected: boolean): void {
    if (this.isDisabled()) return;
    let next: unknown;
    if (this.multiple()) {
      const current = this.value();
      const others = (Array.isArray(current) ? current : []).filter((item) => item !== toggleValue);
      next = selected ? [...others, toggleValue] : others;
    } else {
      next = toggleValue;
    }
    this.value.set(next);
    this.onChange(next);
  }

  markTouched(): void {
    this.onTouched();
  }

  override writeValue(value: unknown): void {
    this.value.set(value ?? null);
  }

  override registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  override setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
