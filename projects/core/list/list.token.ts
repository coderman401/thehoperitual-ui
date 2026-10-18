import { InjectionToken, Signal } from '@angular/core';

export type ListSelectionMode = 'none' | 'single' | 'multi';

export interface KinListContext {
  selectionMode: Signal<ListSelectionMode>;
  disabled: Signal<boolean>;
  selectItem(value: any, selected: boolean): void;
  isSelected(value: any): boolean;
}

export const KIN_LIST = new InjectionToken<KinListContext>('KIN_LIST');
