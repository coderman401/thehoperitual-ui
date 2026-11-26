import { Injectable, inject, ComponentRef } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { KinToastConfig } from './toast-config';
import { KinToastRef } from './toast-ref';
import { KinToastContainerComponent, ToastItem } from './toast-container.component';

/** Resolved config with all defaults applied */
type ResolvedConfig = Required<KinToastConfig>;

const DEFAULTS: ResolvedConfig = {
  position: 'top-right',
  mode: 'stacked',
  stackGap: '0.5rem',
  stackVisibleLimit: 3,
  title: '',
  color: 'neutral',
  dismissible: true,
  closeIcon: 'clear',
  duration: 3000,
  width: '24rem',
};

@Injectable({ providedIn: 'root' })
export class KinToastService {
  private overlay = inject(Overlay);

  private overlayRef: OverlayRef | null = null;
  private containerRef: ComponentRef<KinToastContainerComponent> | null = null;

  private toastIdCounter = 0;

  private getContainer(): KinToastContainerComponent {
    if (!this.overlayRef || !this.containerRef) {
      this.overlayRef = this.overlay.create({
        positionStrategy: this.overlay.position().global(),
        hasBackdrop: false,
        panelClass: 'kin-toast-overlay-pane',
      });

      const portal = new ComponentPortal(KinToastContainerComponent);
      this.containerRef = this.overlayRef.attach(portal);
    }

    return this.containerRef.instance;
  }

  /**
   * Show a toast notification.
   *
   * @param message  The body text of the toast.
   * @param config   Optional overrides for position, color, duration, etc.
   * @returns A ref that can be used to programmatically dismiss the toast.
   */
  show(message: string, config?: KinToastConfig): KinToastRef {
    const container = this.getContainer();

    const merged: ResolvedConfig = { ...DEFAULTS, ...config };

    // Clamp stackVisibleLimit
    merged.stackVisibleLimit = Math.max(1, Math.min(merged.stackVisibleLimit, 8));

    const id = `kin-toast-${this.toastIdCounter++}`;
    const ref = new KinToastRef(id);

    const toastItem: ToastItem = {
      id,
      message,
      config: merged,
      ref,
      remainingMs: merged.duration,
      timerStartedAt: 0,
      timerId: null,
      isRemoving: false,
    };

    container.addToast(toastItem);

    // Subscribe to dismissal to remove from container
    ref.afterDismissed$.subscribe(() => {
      container.removeToast(id);
    });

    return ref;
  }

  // ── Convenience shortcuts ───────────────────────────────────

  success(message: string, config?: Omit<KinToastConfig, 'color'>): KinToastRef {
    return this.show(message, { ...config, color: 'success' });
  }

  error(message: string, config?: Omit<KinToastConfig, 'color'>): KinToastRef {
    return this.show(message, { ...config, color: 'danger' });
  }

  info(message: string, config?: Omit<KinToastConfig, 'color'>): KinToastRef {
    return this.show(message, { ...config, color: 'info' });
  }

  warning(message: string, config?: Omit<KinToastConfig, 'color'>): KinToastRef {
    return this.show(message, { ...config, color: 'warning' });
  }
}
