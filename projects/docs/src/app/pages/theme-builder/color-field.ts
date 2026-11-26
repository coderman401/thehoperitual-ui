import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  model,
  ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormControl, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { isHex, normalizeHex } from '@thehoperitual/ui/theme';
import { FormFieldComponent, InputComponent, KinInputError, KinPrefix } from '@thehoperitual/ui/input';

const hexValidator = (control: AbstractControl<string>): ValidationErrors | null =>
  isHex(control.value) ? null : { hex: true };

/** A colour swatch (native picker) paired with a validated hex text field. */
@Component({
  selector: 'doc-color-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ReactiveFormsModule, FormFieldComponent, InputComponent, KinInputError, KinPrefix],
  host: { class: 'doc-color-field' },
  templateUrl: './color-field.html',
  styleUrl: './color-field.scss',
})
export class ColorFieldComponent {
  readonly label = input.required<string>();
  readonly value = model.required<string>();

  protected readonly text = new FormControl('', { nonNullable: true, validators: [hexValidator] });

  constructor() {
    // Keep the text box in step with the model (picker, preset or reset changes).
    effect(() => {
      const next = this.value();
      if (this.text.value.toLowerCase() !== next) this.text.setValue(next, { emitEvent: false });
    });

    this.text.valueChanges.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe((raw) => {
      if (isHex(raw)) this.value.set(normalizeHex(raw));
    });
  }

  protected onPick(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
