import { Component, ChangeDetectionStrategy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  KinDialogHeaderComponent,
  KinDialogContentComponent,
  KinDialogActionsComponent,
  KinDialogCloseDirective,
  KIN_DIALOG_DATA,
  KinDialogRef
} from '@thehoperitual/ui/dialog';


import { ButtonComponent } from '@thehoperitual/ui/button';
import { KinConfirmDialogData } from './confirm-dialog.interface';
import { IconComponent } from '@thehoperitual/ui/icon';


@Component({
  selector: 'kin-confirm-dialog',
  imports: [
    IconComponent,
    CommonModule,
    KinDialogHeaderComponent,
    KinDialogContentComponent,
    KinDialogActionsComponent,
    KinDialogCloseDirective,
    ButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./confirm-dialog.component.scss'],
  template: `
    <kin-dialog-header>
      <div class="kin-confirm-header">
        @if (data.icon) {
          <kin-icon class="kin-confirm-icon" [color]="data.iconColor ?? 'danger'">
            {{ data.icon }}
          </kin-icon>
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
        [kinDialogClose]="false"
      >
        {{ data.cancelButtonConfig?.text || 'Cancel' }}
      </button>
      <button
        kin-button
        [variant]="data.confirmButtonConfig?.variant || 'filled'"
        [color]="data.confirmButtonConfig?.color || 'danger'"
        [roundCorner]="!!data.confirmButtonConfig?.roundCorner"
        [kinDialogClose]="true"
        cdkFocusInitial
      >
        {{ data.confirmButtonConfig?.text || 'Confirm' }}
      </button>
    </kin-dialog-actions>
  `,
})
export class KinConfirmDialogComponent {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: KinConfirmDialogData,
  ) { }
}
