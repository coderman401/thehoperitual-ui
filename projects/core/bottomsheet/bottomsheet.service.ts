import { Injectable, Type, inject } from '@angular/core';
import { KinBottomSheetConfig } from './bottomsheet-config';
import { KinBottomSheetRef } from './bottomsheet-ref';
import { KIN_BOTTOMSHEET_DATA } from './bottomsheet-tokens';
import { KinBottomSheetContainerComponent } from './bottomsheet-container.component';
import { KinOverlayService } from '@kinetic-ui/core/primitives';

@Injectable({ providedIn: 'root' })
export class KinBottomSheet {
  private overlayService = inject(KinOverlayService);

  open<T, D = any, R = any>(component: Type<T>, config?: KinBottomSheetConfig<D>): KinBottomSheetRef<R> {
    const bottomSheetConfig: KinBottomSheetConfig<D> = {
      size: 'md',
      hasBackdrop: true,
      closeOnEsc: true,
      ...config,
    };

    const bottomSheetRef = new KinBottomSheetRef<R>();

    this.overlayService.open<T, KinBottomSheetContainerComponent, R>(
      component,
      KinBottomSheetContainerComponent,
      bottomSheetConfig,
      bottomSheetRef,
      KinBottomSheetRef,
      KIN_BOTTOMSHEET_DATA
    );

    return bottomSheetRef;
  }
}
