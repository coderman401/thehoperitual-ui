import { InjectionToken, Signal } from '@angular/core';

export type SelectMode = 'single' | 'multi';

export interface KinSelectContext {
  mode: Signal<SelectMode>;
  selectOption(value: any, selected: boolean): void;
  isSelected(value: any): boolean;
}

export const KIN_SELECT = new InjectionToken<KinSelectContext>('KIN_SELECT');
