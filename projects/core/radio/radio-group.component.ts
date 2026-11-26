import { Component, ChangeDetectionStrategy, input, computed, model, forwardRef, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@thehoperitual/ui/core';

let nextUniqueId = 0;

@Component({
  selector: 'kin-radio-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupComponent),
      multi: true,
    },
  ],
  host: {
    role: 'radiogroup',
    '[class]': 'hostClasses()',
  },
  template: `<ng-content></ng-content>`,
  styleUrl: './radio-group.component.scss',
})
export class RadioGroupComponent extends KinFormControl<unknown> {
  readonly name = input<string>(`kin-radio-group-${nextUniqueId++}`);
  readonly direction = input<'horizontal' | 'vertical'>('vertical');
  readonly color = input<'primary' | 'secondary' | 'success' | 'warning' | 'danger'>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly labelPosition = input<'before' | 'after'>('after');
  readonly disabled = input<boolean>(false);

  readonly _formDisabled = signal<boolean>(false);
  readonly value = model<unknown>(null); // Signal model natively

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  readonly hostClasses = computed(() => `kin-radio-group kin-radio-group--${this.direction()}`);

  protected _onChange = (_: unknown) => { };
  protected _onTouched = () => { };

  override writeValue(value: unknown): void {
    this.value.set(value);
  }
  override registerOnChange(fn: unknown): void {
    this._onChange = fn as (value: unknown) => void;
  }
  override registerOnTouched(fn: unknown): void {
    this._onTouched = fn as () => void;
  }
  override setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  select(value: unknown) {
    if (!this.isDisabled()) {
      this.value.set(value);
      this._onChange(value);
      this._onTouched();
    }
  }

  markTouched() {
    this._onTouched();
  }
}
