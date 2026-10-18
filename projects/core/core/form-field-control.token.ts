import { InjectionToken, Signal } from '@angular/core';

/**
 * Interface that components must implement to be hosted inside a `<kin-form-field>`.
 */
export interface KinFormFieldControl {
  /** Emits true when the control is focused. */
  readonly focused: Signal<boolean>;
  
  /** Emits true when the control is disabled. */
  readonly isDisabled: Signal<boolean>;
}

/**
 * Injection token used by `KinFormFieldControl` components to register themselves with their parent `<kin-form-field>`.
 */
export const KIN_FORM_FIELD_CONTROL = new InjectionToken<KinFormFieldControl>('KIN_FORM_FIELD_CONTROL');
