import { Injectable, Injector, Type, inject } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { hasModifierKey } from '@angular/cdk/keycodes';
import { Overlay } from '@angular/cdk/overlay';
import { KinDrawerConfig } from './drawer-config';
import { KinDrawerContainerComponent } from './drawer-container.component';
import { KinDrawerRef } from './drawer-ref';
import { KIN_DRAWER_DATA } from './drawer-tokens';

/** Opens a component in a panel that slides in from the side of the screen. */
@Injectable({ providedIn: 'root' })
export class KinDrawer {
  private readonly dialog = inject(Dialog);
  private readonly injector = inject(Injector);
  private readonly overlay = inject(Overlay);

  open<T, D = unknown, R = unknown>(component: Type<T>, config: KinDrawerConfig<D> = {}): KinDrawerRef<R> {
    const { side = 'end', size = 'md', hasBackdrop = true, disableClose = false, closeOnEsc = true } = config;
    const drawerRef = new KinDrawerRef<R>();
    const position = this.overlay.position().global().top('0');

    const dialogRef = this.dialog.open<R, D, T>(component, {
      data: config.data,
      ariaLabel: config.ariaLabel,
      ariaLabelledBy: config.ariaLabelledBy,
      height: '100%',
      hasBackdrop,
      backdropClass: 'kin-drawer-backdrop',
      panelClass: [
        'kin-drawer',
        'kin-drawer--entering',
        `kin-drawer--${side}`,
        `kin-drawer--${size}`,
        config.panelClass ?? '',
      ].filter(Boolean),
      disableClose: true, // Closing goes through `drawerRef`, so it can animate.
      positionStrategy: side === 'start' ? position.start('0') : position.end('0'),
      injector: this.injector,
      container: KinDrawerContainerComponent,
      providers: [
        { provide: KIN_DRAWER_DATA, useValue: config.data },
        { provide: KinDrawerRef, useValue: drawerRef },
      ],
    });

    // Reading a size applies the off-screen start. Removing the class then slides it in, and a transition
    // can turn around smoothly when the drawer is closed half way.
    const { overlayElement } = dialogRef.overlayRef;
    void overlayElement.offsetWidth;
    overlayElement.classList.remove('kin-drawer--entering');

    if (!disableClose) {
      dialogRef.backdropClick.subscribe(() => drawerRef.close());
      if (closeOnEsc) {
        dialogRef.keydownEvents.subscribe((event) => {
          if (event.key !== 'Escape' || hasModifierKey(event)) return;
          event.preventDefault();
          drawerRef.close();
        });
      }
    }

    drawerRef._setCloseFn((result) => {
      dialogRef.overlayRef.detachBackdrop();
      overlayElement.classList.add('kin-drawer--closing');
      // Wait for whatever the stylesheet animates. With reduced motion there is nothing to wait for.
      const animations = overlayElement.getAnimations?.() ?? [];
      void Promise.allSettled(animations.map(({ finished }) => finished)).then(() => dialogRef.close(result));
    });

    // Closed from outside, for example by a route change: the overlay is gone, so there is nothing to animate.
    dialogRef.closed.subscribe((result) => {
      drawerRef._setCloseFn(() => undefined);
      drawerRef.close(result);
    });

    return drawerRef;
  }
}
