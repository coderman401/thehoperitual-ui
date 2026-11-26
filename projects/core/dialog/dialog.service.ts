import { Injectable, Type, inject, Injector } from '@angular/core';
import { Dialog, DialogConfig, DialogRef } from '@angular/cdk/dialog';
import { KinDialogConfig } from './dialog-config';
import { KinDialogRef } from './dialog-ref';
import { KIN_DIALOG_DATA, KIN_DIALOG_FULL_CONFIG } from './dialog-tokens';
import { KinDialogContainerComponent } from './dialog-container.component';
import { Overlay } from '@angular/cdk/overlay';


@Injectable({ providedIn: 'root' })
export class KinDialog {
  private dialog = inject(Dialog);
  private injector = inject(Injector);
  private overlay = inject(Overlay);

  open<T, D = unknown, R = unknown>(component: Type<T>, config?: KinDialogConfig<D>): KinDialogRef<R> {
    const kinRef = new KinDialogRef<R>();

    const disableClose = config?.disableClose ?? false;
    const closeOnEsc = config?.closeOnEsc ?? true;

    let positionStrategy = this.overlay.position().global();
    switch (config?.position) {
      case 'top':
        positionStrategy.centerHorizontally().top('1rem');
        break;
      case 'bottom':
        positionStrategy.centerHorizontally().bottom('1rem');
        break;
      case 'left':
        positionStrategy.centerVertically().left('1rem');
        break;
      case 'right':
        positionStrategy.centerVertically().right('1rem');
        break;
      case 'top-left':
        positionStrategy.top('1rem').left('1rem');
        break;
      case 'top-right':
        positionStrategy.top('1rem').right('1rem');
        break;
      case 'bottom-left':
        positionStrategy.bottom('1rem').left('1rem');
        break;
      case 'bottom-right':
        positionStrategy.bottom('1rem').right('1rem');
        break;
      case 'center':
      default:
        positionStrategy.centerHorizontally().centerVertically();
        break;
    }

    const dialogConfig: DialogConfig<D, DialogRef<R, T>> = {
      data: config?.data,
      ariaLabel: config?.ariaLabel,
      ariaLabelledBy: config?.ariaLabelledBy,
      width: config?.customWidth,
      height: config?.customHeight,
      maxWidth: config?.customWidth ? '100vw' : undefined,
      hasBackdrop: config?.hasBackdrop ?? true,
      backdropClass: ['kin-dialog-backdrop', config?.backdropClass || ''],
      panelClass: [
        'kin-dialog-panel',
        `kin-dialog--${config?.size || 'md'}`,
        config?.panelClass || '',
      ],
      disableClose: true, // ALWAYS true so we can intercept and animate out
      positionStrategy: positionStrategy,
      injector: this.injector,
      container: KinDialogContainerComponent,
      providers: [
        { provide: KIN_DIALOG_DATA, useValue: config?.data },
        { provide: KinDialogRef, useValue: kinRef },
        { provide: KIN_DIALOG_FULL_CONFIG, useValue: config },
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

    // When KinDialogRef.close() is called, close the CDK dialog with animation
    kinRef._setCloseFn((result?: R) => {
      if (cdkRef.overlayRef && cdkRef.overlayRef.overlayElement) {
        // Notify the container to start closing animation
        const container = cdkRef.containerInstance as KinDialogContainerComponent;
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

    // When CDK dialog closes (e.g. via backdrop click or ESC), notify KinDialogRef subscribers
    cdkRef.closed.subscribe((result) => {
      // KinDialogRef afterClosed observable will emit this
      if (!kinRef.hasClosed) {
        kinRef.close(result as R);
      }
    });

    return kinRef;
  }
}
