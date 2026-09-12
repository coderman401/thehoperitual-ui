import { InjectionToken, Signal } from '@angular/core';

export interface FormFieldContext {
  hasError: Signal<boolean>;
  hasHint: Signal<boolean>;
  labelId: Signal<string>;
  errorId: Signal<string>;
  hintId: Signal<string>;
}

export const KIN_FORM_FIELD = new InjectionToken<FormFieldContext>('KIN_FORM_FIELD');
