import { KinFormControl, KIN_FORM_FIELD, KIN_FORM_FIELD_CONTROL, KinFormFieldControl } from '@thehoperitual/ui/core';
import { ChangeDetectionStrategy, Component, computed, ElementRef, forwardRef, inject, input, model, output, signal, viewChild, ViewEncapsulation } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';
export type InputSize = 'sm' | 'md' | 'lg';

let nextInputId = 0;

@Component({
  selector: 'kin-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  host: { '[class]': 'hostClasses()' },
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
    {
      provide: KIN_FORM_FIELD_CONTROL,
      useExisting: forwardRef(() => InputComponent),
    }
  ],
})
export class InputComponent extends KinFormControl<string> implements KinFormFieldControl {
  private readonly formField = inject(KIN_FORM_FIELD, { optional: true });

  readonly label = input<string>('');
  readonly placeholder = input<string>('');
  readonly type = input<InputType>('text');
  readonly size = input<InputSize>('md');

  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);

  readonly value = model<string>('');

  readonly focused = signal(false);
  readonly _formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  readonly isInvalid = computed(() => this.formField?.hasError() ?? false);

  /** Unique per instance; the previous label-derived id collided for unlabeled inputs. */
  protected readonly inputId = `kin-input-${nextInputId++}`;

  /** Inside a labelled form field the visible label names the control. */
  readonly labelledBy = computed(() =>
    !this.label() && this.formField?.hasLabel?.() ? this.formField.labelId() : null,
  );

  readonly ariaDescribedBy = computed(() => {
    if (this.formField?.hasError()) {
      return this.formField.errorId();
    }
    if (this.formField?.hasHint()) {
      return this.formField.hintId();
    }
    return null;
  });

  readonly inputEvent = output<Event>({ alias: 'input' });
  readonly blurEvent = output<FocusEvent>({ alias: 'blur' });
  readonly focusEvent = output<FocusEvent>({ alias: 'focus' });

  readonly hostClasses = computed(() =>
    [
      'kin-input',
      `kin-input--${this.size()}`,
      this.focused() ? 'kin-input--focused' : '',
      this.isDisabled() ? 'kin-input--disabled' : '',
      this.isInvalid() ? 'kin-input--error' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly nativeInput = viewChild<ElementRef<HTMLInputElement>>('nativeInput');

  public focus(): void {
    this.nativeInput()?.nativeElement.focus();
  }

  onFocus(e: FocusEvent): void {
    this.focused.set(true);
    this.focusEvent.emit(e);
  }

  onBlur(e: FocusEvent): void {
    this.focused.set(false);
    this.onTouched();
    this.blurEvent.emit(e);
  }

  onInput(e: Event): void {
    const val = (e.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
    this.inputEvent.emit(e);
  }

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  override writeValue(value: string): void {
    this.value.set(value != null ? value : '');
  }

  override registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  override setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }
}
