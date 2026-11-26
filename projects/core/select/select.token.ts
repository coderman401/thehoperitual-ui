import { InjectionToken, Signal } from '@angular/core';

export type SelectMode = 'single' | 'multi';

/** @internal */
export interface KinSelectContext {
  mode: Signal<SelectMode>;
  selectOption(value: unknown, selected: boolean): void;
  isSelected(value: unknown): boolean;
  isOptionVisible(label: string): boolean;
}

/** @internal */
export const KIN_SELECT = new InjectionToken<KinSelectContext>('KIN_SELECT');
