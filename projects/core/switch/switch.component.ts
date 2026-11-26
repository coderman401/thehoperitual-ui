import { Component, ChangeDetectionStrategy, input, computed, model, signal, ViewEncapsulation } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@thehoperitual/ui/core';
import { IconComponent } from '@thehoperitual/ui/icon';

let nextUniqueId = 0;

export type SwitchColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type SwitchSize = 'sm' | 'md' | 'lg';
export type SwitchLabelPosition = 'before' | 'after';

@Component({
  imports: [IconComponent],
  selector: 'kin-switch',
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

  /** Set by Angular reactive forms when FormControl.disable() is called. */
  private readonly _formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  readonly hostClasses = computed(() => [
    'kin-switch',
    `kin-switch--${this.color()}`,
    `kin-switch--${this.size()}`,
    this.checked() ? 'kin-switch--checked' : '',
    this.isDisabled() ? 'kin-switch--disabled' : '',
    this.rectangular() ? 'kin-switch--rectangular' : ''
  ].filter(Boolean).join(' '));

  protected _onChange: (value: boolean) => void = () => { };
  protected _onTouched: () => void = () => { };

  override writeValue(value: boolean): void {
    this.checked.set(!!value);
  }
  override registerOnChange(fn: (value: boolean) => void): void {
    this._onChange = fn;
  }
  override registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }
  override setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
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
