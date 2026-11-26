import { Injectable, Type, inject, Injector } from '@angular/core';
import { Dialog, DialogConfig, DialogRef } from '@angular/cdk/dialog';
import { KinBottomSheetConfig } from './bottomsheet-config';
import { KinBottomSheetRef } from './bottomsheet-ref';
import { KIN_BOTTOMSHEET_DATA } from './bottomsheet-tokens';
import { KinBottomSheetContainerComponent } from './bottomsheet-container.component';
import { Overlay } from '@angular/cdk/overlay';
import { InjectionToken } from '@angular/core';

export const KIN_BOTTOMSHEET_FULL_CONFIG = new InjectionToken<KinBottomSheetConfig>('KIN_BOTTOMSHEET_FULL_CONFIG');

@Injectable({ providedIn: 'root' })
export class KinBottomSheet {
  private dialog = inject(Dialog);
  private injector = inject(Injector);
  private overlay = inject(Overlay);

  open<T, D = unknown, R = unknown>(
    component: Type<T>,
    config?: KinBottomSheetConfig<D>,
  ): KinBottomSheetRef<R> {
    const kinRef = new KinBottomSheetRef<R>();

    const disableClose = config?.disableClose ?? false;
    const closeOnEsc = config?.closeOnEsc ?? true;

    const dialogConfig: DialogConfig<D, DialogRef<R, T>> = {
      data: config?.data,
      ariaLabel: config?.ariaLabel,
      ariaLabelledBy: config?.ariaLabelledBy,
      width: config?.customWidth,
      height: config?.customHeight,
      maxWidth: config?.customWidth ? '100vw' : undefined,
      hasBackdrop: config?.hasBackdrop ?? true,
      backdropClass: ['kin-bottomsheet-backdrop', config?.backdropClass || ''],
      panelClass: [
        'kin-bottomsheet-panel',
        `kin-bottomsheet--${config?.size || 'md'}`,
        config?.panelClass || '',
      ],
      disableClose: true, // ALWAYS true so we can intercept and animate out
      positionStrategy: this.overlay.position().global().centerHorizontally().bottom('0'),
      injector: this.injector,
      container: KinBottomSheetContainerComponent,
      providers: [
        { provide: KIN_BOTTOMSHEET_DATA, useValue: config?.data },
        { provide: KinBottomSheetRef, useValue: kinRef },
        { provide: KIN_BOTTOMSHEET_FULL_CONFIG, useValue: config },
      ],
    };

    const cdkRef = this.dialog.open<R, D, T>(component, dialogConfig);

    // Manually handle backdrop click
    if (!disableClose) {
      cdkRef.backdropClick.subscribe(() => {
        kinRef.close();
      });
    }

    // Manually handle Escape key
    if (!disableClose && closeOnEsc) {
      cdkRef.keydownEvents.subscribe((event) => {
        if (event.key === 'Escape') {
          kinRef.close();
        }
      });
    }

    const enterDuration = config?.enterAnimationDuration;
    const exitDuration = config?.exitAnimationDuration;

    if (cdkRef.overlayRef) {
      // Handle hasBackdrop=false case so the global wrapper doesn't block pointer events
      if (config?.hasBackdrop === false) {
        cdkRef.overlayRef.hostElement.style.pointerEvents = 'none';
      }

      if (enterDuration !== undefined) {
        cdkRef.overlayRef.overlayElement.style.setProperty(
          '--enter-duration',
          `${enterDuration}ms`,
        );
        cdkRef.overlayRef.backdropElement?.style.setProperty(
          '--enter-duration',
          `${enterDuration}ms`,
        );
      }
      if (exitDuration !== undefined) {
        cdkRef.overlayRef.overlayElement.style.setProperty('--exit-duration', `${exitDuration}ms`);
        cdkRef.overlayRef.backdropElement?.style.setProperty(
          '--exit-duration',
          `${exitDuration}ms`,
        );
      }
    }

    // When KinBottomSheetRef.close() is called, close the CDK dialog with animation
    kinRef._setCloseFn((result?: R) => {
      if (cdkRef.overlayRef && cdkRef.overlayRef.overlayElement) {
        // Notify the container to start closing animation
        const container = cdkRef.containerInstance as KinBottomSheetContainerComponent;
        if (container) {
          container.isOpen.set(false);
          container.isClosing.set(true);
        }

        const backdrop = cdkRef.overlayRef.backdropElement;
        if (backdrop) {
          cdkRef.overlayRef.detachBackdrop();
        }
        setTimeout(() => {
          cdkRef.close(result);
        }, exitDuration ?? 200); // Wait for exit animation
      } else {
        cdkRef.close(result);
      }
    });

    // When CDK bottomsheet closes (e.g. via backdrop click or ESC), notify KinBottomSheetRef subscribers
    cdkRef.closed.subscribe((result) => {
      // KinBottomsheetRef afterClosed observable will emit this
      if (!kinRef.hasClosed) {
        kinRef.close(result as R);
      }
    });

    return kinRef;
  }
}
