import { Component, ChangeDetectionStrategy, input, computed, model, ViewEncapsulation } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@kinetic-ui/core/core';

let nextUniqueId = 0;

export type SwitchColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type SwitchSize = 'sm' | 'md' | 'lg';
export type SwitchLabelPosition = 'before' | 'after';

@Component({
  selector: 'kin-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: SwitchComponent,
      multi: true,
    }
  ],
  host: {
    '[class]': 'hostClasses()',
  },
  templateUrl: './switch.component.html',
  styleUrl: './switch.component.scss'
})
export class SwitchComponent extends KinFormControl<boolean> {
  readonly inputId = input<string>(`kin-switch-${nextUniqueId++}`);
  readonly name = input<string>(`kin-switch-name-${nextUniqueId}`);
  readonly label = input<string>('');
  readonly labelPosition = input<SwitchLabelPosition>('after');

  readonly color = input<SwitchColor>('primary');
  readonly size = input<SwitchSize>('md');
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);

  // Custom switch icons (e.g. 'check', 'close') for material-symbols-rounded
  readonly checkedIcon = input<string>();
  readonly uncheckedIcon = input<string>();

  // Rectangular shape option
  readonly rectangular = input<boolean>(false);

  readonly checked = model<boolean>(false); // Signal form [(checked)] support

  readonly isDisabled = computed(() => this.disabled());

  readonly hostClasses = computed(() => [
    'kin-switch',
    `kin-switch--${this.color()}`,
    `kin-switch--${this.size()}`,
    this.checked() ? 'kin-switch--checked' : '',
    this.isDisabled() ? 'kin-switch--disabled' : '',
    this.rectangular() ? 'kin-switch--rectangular' : ''
  ].filter(Boolean).join(' '));

  protected _onChange = (_: any) => {};
  protected _onTouched = () => {};

  override writeValue(value: any): void {
    this.checked.set(!!value);
  }
  override registerOnChange(fn: any): void {
    this._onChange = fn;
  }
  override registerOnTouched(fn: any): void {
    this._onTouched = fn;
  }
  override setDisabledState(isDisabled: boolean): void {
    // Angular reactive forms disables
  }

  toggle() {
    if (!this.isDisabled()) {
      this.checked.update(v => !v);
      this._onChange(this.checked());
      this._onTouched();
    }
  }

  markTouched() {
    this._onTouched();
  }
}
