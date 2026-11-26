import {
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

export type CheckboxColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type CheckboxSize = 'sm' | 'md' | 'lg';
export type CheckboxLabelPosition = 'start' | 'end';

let _uid = 0;

@Component({
  selector: 'kin-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
  host: {
    '[class]': 'hostClasses()',
  },
})
export class CheckboxComponent extends KinFormControl<boolean> {
  /** Unique ID for linking <label> and <input>. */
  readonly inputId = `kin-checkbox-${++_uid}`;

  // ── Inputs ──────────────────────────────────────────────────────────
  readonly color = input<CheckboxColor>('primary');
  readonly size = input<CheckboxSize>('md');
  readonly labelPosition = input<CheckboxLabelPosition>('end');
  readonly circular = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);
  readonly name = input<string>('');
  readonly label = input<string>('');

  /**
   * Two-way bindable checked state.
   * Works with both `[(checked)]` and `formControl` / `ngModel`.
   */
  readonly checked = model<boolean>(false);

  /**
   * Puts the checkbox in an indeterminate (dash) state.
   * Keep this input in sync with the parent selection state.
   */
  readonly indeterminate = input<boolean>(false);

  /** Set by Angular reactive forms when FormControl.disable() is called. */
  private readonly _formDisabled = signal(false);
  /** True when disabled by input OR by reactive form. */
  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  // ── Internal CVA callbacks ───────────────────────────────────────────
  protected _onChange: (value: boolean) => void = () => {};
  protected _onTouched: () => void = () => {};

  // ── Host classes ────────────────────────────────────────────────────
  readonly hostClasses = computed(() => {
    const classes = [
      'kin-checkbox',
      `kin-checkbox--${this.color()}`,
      `kin-checkbox--${this.size()}`,
      `kin-checkbox--label-${this.labelPosition()}`,
    ];
    if (this.circular())      classes.push('kin-checkbox--circular');
    if (this.checked())       classes.push('kin-checkbox--checked');
    if (this.indeterminate()) classes.push('kin-checkbox--indeterminate');
    if (this.isDisabled())    classes.push('kin-checkbox--disabled');
    return classes.join(' ');
  });

  // ── Interaction ─────────────────────────────────────────────────────
  toggle(): void {
    if (this.isDisabled()) return;
    const next = !this.checked();
    this.checked.set(next);
    this._onChange(next);
    this._onTouched();
  }

  // ── ControlValueAccessor ────────────────────────────────────────────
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
}
