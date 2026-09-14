import { Component, ChangeDetectionStrategy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KinDialogRef } from './dialog-ref';
import { KIN_DIALOG_DATA } from './dialog-tokens';
import { KinDialogHeaderComponent, KinDialogContentComponent, KinDialogActionsComponent, KinDialogCloseDirective } from './dialog-directives';
import { ButtonColor, ButtonComponent, ButtonSize, ButtonVariant } from '@kinetic-ui/core/button';

export interface ButtonConfig {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  roundCorner?: boolean;
  text: string;
}

export interface KinConfirmDialogData {
  title: string;
  message: string;
  icon?: string;
  iconColor?: 'primary' | 'danger' | 'success' | 'warning' | 'neutral';
  confirmButtonConfig?: ButtonConfig;
  cancelButtonConfig?: ButtonConfig;
}

@Component({
  selector: 'kin-confirm-dialog',
  standalone: true,
  imports: [CommonModule, KinDialogHeaderComponent, KinDialogContentComponent, KinDialogActionsComponent, KinDialogCloseDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./confirm-dialog.component.scss'],
  template: `
    <kin-dialog-header>
      <div class="kin-confirm-header">
        @if (data.icon) {
          <span class="material-symbols-rounded kin-confirm-icon" [style.color]="iconColor()">
            {{ data.icon }}
          </span>
        }
        <span>{{ data.title }}</span>
      </div>
    </kin-dialog-header>

    <kin-dialog-content>
      <p class="kin-confirm-message">{{ data.message }}</p>
    </kin-dialog-content>

    <kin-dialog-actions>
      <button
        kin-button
        [variant]="data.cancelButtonConfig?.variant || 'text'"
        [color]="data.cancelButtonConfig?.color || 'neutral'"
        [roundCorner]="!!data.cancelButtonConfig?.roundCorner"
        (click)="dialogRef.close(false)">
        {{ data.cancelButtonConfig?.text || 'Cancel' }}
      </button>
      <button
        kin-button
        [variant]="data.confirmButtonConfig?.variant || 'filled'"
        [color]="data.confirmButtonConfig?.color || 'danger'"
        [roundCorner]="!!data.confirmButtonConfig?.roundCorner"
        (click)="dialogRef.close(true)">
        {{ data.confirmButtonConfig?.text || 'Confirm' }}
      </button>
    </kin-dialog-actions>
  `
})
export class KinConfirmDialogComponent {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: KinConfirmDialogData
  ) {}

  iconColor() {
    const color = this.data.iconColor || 'danger';
    return `var(--kin-color-${color})`;
  }
}
