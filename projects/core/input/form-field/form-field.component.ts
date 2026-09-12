import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  input,
  Signal,
  ViewEncapsulation,
  forwardRef,
  signal,
} from '@angular/core';
import { InputComponent } from '../input.component';
import { KinPrefix } from '../directives/prefix.directive';
import { KinSuffix } from '../directives/suffix.directive';
import { KinInputError } from '../directives/error.directive';
import { KinInputHint } from '../directives/hint.directive';
import { KIN_FORM_FIELD, FormFieldContext } from '@kinetic-ui/core/core';

let nextId = 0;

/**
 * Shared shape that both InputComponent and TextareaComponent expose.
 */
interface FormFieldChild {
  readonly focused: Signal<boolean>;
  readonly isDisabled: Signal<boolean>;
}

export type FormFieldSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'kin-form-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'hostClasses()' },
  providers: [
    {
      provide: KIN_FORM_FIELD,
      useExisting: forwardRef(() => FormFieldComponent),
    },
  ],
  template: `
    @if (label()) {
      <label class="kin-form-field__label" [id]="labelId()">
        {{ label() }}
      </label>
    }

    <div class="kin-form-field__container">
      @if (hasPrefix()) {
        <span class="kin-form-field__prefix" aria-hidden="true">
          <ng-content select="[kinPrefix]" />
        </span>
      }

      <div class="kin-form-field__control">
        <ng-content />
      </div>

      @if (hasSuffix()) {
        <span class="kin-form-field__suffix" aria-hidden="true">
          <ng-content select="[kinSuffix]" />
        </span>
      }
    </div>

    <div class="kin-form-field__subscript" [class.kin-form-field__subscript--visible]="hasError() || hasHint()">
      <div class="kin-form-field__subscript-inner">
        <div class="kin-form-field__error" role="alert" [id]="errorId()" [class.kin-form-field__error--visible]="hasError()">
          <ng-content select="[kinInputError]" />
        </div>
        <div class="kin-form-field__hint" [id]="hintId()" [class.kin-form-field__hint--visible]="hasHint() && !hasError()">
          <ng-content select="[kinInputHint]" />
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./form-field.component.scss'],
})
export class FormFieldComponent implements FormFieldContext {
  readonly label = input<string>('');
  readonly size = input<FormFieldSize>('md');

  readonly labelId = signal(`kin-form-field-label-${nextId++}`);
  readonly errorId = signal(`kin-form-field-error-${nextId++}`);
  readonly hintId = signal(`kin-form-field-hint-${nextId++}`);

  readonly inputChild = contentChild(InputComponent);
  readonly prefixes = contentChildren(KinPrefix);
  readonly suffixes = contentChildren(KinSuffix);
  readonly errors = contentChildren(KinInputError);
  readonly hints = contentChildren(KinInputHint);

  readonly activeChild = computed<FormFieldChild | undefined>(() => {
    return this.inputChild() ?? undefined;
  });

  readonly hasPrefix = computed(() => this.prefixes().length > 0);
  readonly hasSuffix = computed(() => this.suffixes().length > 0);
  readonly hasError = computed(() => this.errors().length > 0);
  readonly hasHint = computed(() => this.hints().length > 0);

  readonly hostClasses = computed(() => {
    const child = this.activeChild();
    return [
      'kin-form-field',
      `kin-form-field--${this.size()}`,
      child?.focused() ? 'kin-form-field--focused' : '',
      child?.isDisabled() ? 'kin-form-field--disabled' : '',
      this.hasError() ? 'kin-form-field--error' : '',
      this.hasPrefix() ? 'kin-form-field--has-prefix' : '',
      this.hasSuffix() ? 'kin-form-field--has-suffix' : '',
    ]
      .filter(Boolean)
      .join(' ');
  });
}
