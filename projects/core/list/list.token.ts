import { InjectionToken, Signal } from '@angular/core';

export type ListSelectionMode = 'none' | 'single' | 'multi';

export interface KinListContext {
  selectionMode: Signal<ListSelectionMode>;
  isDisabled: Signal<boolean>;
  selectItem(value: unknown, selected: boolean): void;
  isSelected(value: unknown): boolean;
}

export const KIN_LIST = new InjectionToken<KinListContext>('KIN_LIST');
