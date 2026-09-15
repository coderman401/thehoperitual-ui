import { Injectable, Type, inject } from '@angular/core';
import { KinDialogConfig } from './dialog-config';
import { KinDialogRef } from './dialog-ref';
import { KIN_DIALOG_DATA } from './dialog-tokens';
import { KinDialogContainerComponent } from './dialog-container.component';
import { KinOverlayService } from '@kinetic-ui/core/primitives';

@Injectable({ providedIn: 'root' })
export class KinDialog {
  private overlayService = inject(KinOverlayService);

  open<T, D = any, R = any>(component: Type<T>, config?: KinDialogConfig<D>): KinDialogRef<R> {
    const dialogConfig: KinDialogConfig<D> = {
      size: 'md',
      hasBackdrop: true,
      closeOnEsc: true,
      position: 'center',
      ...config,
    };

    const dialogRef = new KinDialogRef<R>();

    this.overlayService.open<T, KinDialogContainerComponent, R>(
      component,
      KinDialogContainerComponent,
      dialogConfig,
      dialogRef,
      KinDialogRef,
      KIN_DIALOG_DATA
    );

    return dialogRef;
  }
}
