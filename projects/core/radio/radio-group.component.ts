import { Component, ChangeDetectionStrategy, input, computed, model, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@kinetic-ui/core/core';

let nextUniqueId = 0;

@Component({
  selector: 'kin-radio-group',
  standalone: true,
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
  styles: `
    :host {
      display: flex;
      gap: var(--space-4);
    }
    :host(.kin-radio-group--vertical) {
      flex-direction: column;
      gap: var(--space-2);
    }
  `,
})
export class RadioGroupComponent extends KinFormControl<any> {
  readonly name = input<string>(`kin-radio-group-${nextUniqueId++}`);
  readonly direction = input<'horizontal' | 'vertical'>('vertical');
  readonly color = input<'primary' | 'secondary' | 'success' | 'warning' | 'danger'>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly labelPosition = input<'before' | 'after'>('after');
  readonly disabled = input<boolean>(false);

  readonly value = model<any>(null); // Signal model natively

  readonly hostClasses = computed(() => `kin-radio-group kin-radio-group--${this.direction()}`);

  protected _onChange = (_: any) => {};
  protected _onTouched = () => {};

  override writeValue(value: any): void {
    this.value.set(value);
  }
  override registerOnChange(fn: any): void {
    this._onChange = fn;
  }
  override registerOnTouched(fn: any): void {
    this._onTouched = fn;
  }
  override setDisabledState(isDisabled: boolean): void {
    // handled via input typically in signals, but available if reactive forms pushes it.
  }

  select(value: any) {
    if (!this.disabled()) {
      this.value.set(value);
      this._onChange(value);
      this._onTouched();
    }
  }

  markTouched() {
    this._onTouched();
  }
}
