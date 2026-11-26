import { KinFormControl, KIN_FORM_FIELD, KIN_FORM_FIELD_CONTROL, KinFormFieldControl } from '@thehoperitual/ui/core';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
  AfterViewInit,
  inject,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

export type TextareaSize = 'sm' | 'md' | 'lg';
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both' | 'auto';

@Component({
  selector: 'kin-textarea',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
  host: { '[class]': 'hostClasses()' },
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true,
    },
    {
      provide: KIN_FORM_FIELD_CONTROL,
      useExisting: forwardRef(() => TextareaComponent),
    }
  ],
})
export class TextareaComponent extends KinFormControl<string> implements AfterViewInit, KinFormFieldControl {
  private readonly formField = inject(KIN_FORM_FIELD, { optional: true });

  readonly label = input<string>('');
  readonly placeholder = input<string>('');
  readonly size = input<TextareaSize>('md');
  readonly rows = input<number>(3);
  readonly resize = input<TextareaResize>('vertical');
  readonly maxLength = input<number | null>(null);

  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);

  readonly value = model<string>('');

  readonly focused = signal(false);
  readonly _formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  readonly isInvalid = computed(() => this.formField?.hasError() ?? false);

  readonly ariaDescribedBy = computed(() => {
    if (this.formField?.hasError()) {
      return this.formField.errorId();
    }
    if (this.formField?.hasHint()) {
      return this.formField.hintId();
    }
    return null;
  });

  readonly charCount = computed(() => this.value().length);

  readonly inputEvent = output<Event>({ alias: 'input' });
  readonly blurEvent = output<FocusEvent>({ alias: 'blur' });
  readonly focusEvent = output<FocusEvent>({ alias: 'focus' });

  readonly hostClasses = computed(() =>
    [
      'kin-textarea',
      `kin-textarea--${this.size()}`,
      `kin-textarea--resize-${this.resize()}`,
      this.focused() ? 'kin-textarea--focused' : '',
      this.isDisabled() ? 'kin-textarea--disabled' : '',
      this.isInvalid() ? 'kin-textarea--error' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly nativeTextarea = viewChild<ElementRef<HTMLTextAreaElement>>('nativeTextarea');

  ngAfterViewInit(): void {
    if (this.resize() === 'auto') {
      this.adjustHeight();
    }
  }

  public focus(): void {
    this.nativeTextarea()?.nativeElement.focus();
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
    const val = (e.target as HTMLTextAreaElement).value;
    this.value.set(val);
    this.onChange(val);
    this.inputEvent.emit(e);

    if (this.resize() === 'auto') {
      this.adjustHeight();
    }
  }

  private adjustHeight(): void {
    const textarea = this.nativeTextarea()?.nativeElement;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  override writeValue(value: string): void {
    this.value.set(value != null ? value : '');
    if (this.resize() === 'auto') {
      // Need to wait for the DOM to update
      queueMicrotask(() => this.adjustHeight());
    }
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
