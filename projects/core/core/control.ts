import { ControlValueAccessor } from '@angular/forms';

/**
 * Abstract base class for all The Hope Ritual UI form-value components.
 *
 * Every component that participates in Angular forms (Checkbox, Radio,
 * Switch, Input, Select, etc.) MUST:
 *   1. Extend `KinFormControl<T>`
 *   2. Provide `NG_VALUE_ACCESSOR` pointing to itself
 *
 * This gives every form component a consistent, typed interface and makes
 * future DI-based patterns (e.g. form-field wrappers) straightforward.
 *
 * @example
 * ```ts
 * providers: [{
 *   provide: NG_VALUE_ACCESSOR,
 *   useExisting: forwardRef(() => MyComponent),
 *   multi: true,
 * }]
 * export class MyComponent extends KinFormControl<string> { ... }
 * ```
 */
export abstract class KinFormControl<T = unknown> implements ControlValueAccessor {
  /** Called by Angular when the form model value changes programmatically. */
  abstract writeValue(value: T): void;

  /** Registers the callback Angular calls when the user changes the value. */
  abstract registerOnChange(fn: (value: T) => void): void;

  /** Registers the callback Angular calls when the control is touched. */
  abstract registerOnTouched(fn: () => void): void;

  /** Called by Angular when the disabled state of the form control changes. */
  setDisabledState?(isDisabled: boolean): void;
}
