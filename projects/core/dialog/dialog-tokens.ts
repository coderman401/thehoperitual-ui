import type { KinDialogConfig } from './dialog-config';
import { InjectionToken } from '@angular/core';

export const KIN_DIALOG_DATA = new InjectionToken<unknown>('KIN_DIALOG_DATA');
export const KIN_DIALOG_FULL_CONFIG = new InjectionToken<KinDialogConfig>('KIN_DIALOG_FULL_CONFIG');
