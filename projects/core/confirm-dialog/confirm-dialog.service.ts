import { inject, Injectable } from '@angular/core';
import { KinDialog, KinDialogRef } from '@thehoperitual/ui/dialog';
import { KinConfirmDialogComponent } from './confirm-dialog.component';
import { KinConfirmDialogData } from './confirm-dialog.interface';

@Injectable({ providedIn: 'root' })
export class KinConfirmDialog {
  private readonly dialog = inject(KinDialog);

  openConfirm(data: KinConfirmDialogData): KinDialogRef<boolean> {
    return this.dialog.open<KinConfirmDialogComponent, KinConfirmDialogData, boolean>(
      KinConfirmDialogComponent,
      {
        data,
        size: 'sm',
        enterAnimationDuration: 300,
        exitAnimationDuration: 220,
      },
    );
  }
}
