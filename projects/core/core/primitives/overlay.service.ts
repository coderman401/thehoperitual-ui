import { Injectable, Type, Injector, inject } from '@angular/core';
import { Overlay, OverlayConfig, ConnectedPosition } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

export interface KinConnectedOverlayConfig {
  trigger: HTMLElement;
  position: 'top' | 'bottom' | 'left' | 'right';
  panelClass?: string | string[];
  backdropClass?: string | string[];
  hasBackdrop?: boolean;
  offset?: number;
  width?: string | number;
  minWidth?: string | number;
}

@Injectable({ providedIn: 'root' })
export class KinOverlayService {
  private overlay = inject(Overlay);
  private injector = inject(Injector);

  /**
   * Connected overlay used by Tooltip, Popover, Menu etc.
   */
  openConnected<T>(
    component: Type<T>,
    config: KinConnectedOverlayConfig
  ) {
    const positionStrategy = this.overlay.position()
      .flexibleConnectedTo(config.trigger)
      .withFlexibleDimensions(false)
      .withViewportMargin(8);

    const offset = config.offset ?? 8;
    const positions: ConnectedPosition[] = this.getPositions(config.position, offset);
    positionStrategy.withPositions(positions);

    const overlayConfig = new OverlayConfig({
      positionStrategy,
      hasBackdrop: config.hasBackdrop ?? false,
      backdropClass: config.backdropClass,
      panelClass: config.panelClass,
      width: config.width,
      minWidth: config.minWidth,
      scrollStrategy: this.overlay.scrollStrategies.reposition()
    });

    const overlayRef = this.overlay.create(overlayConfig);
    const portal = new ComponentPortal(component, null, this.injector);
    const componentRef = overlayRef.attach(portal);

    return { overlayRef, componentRef, positionStrategy };
  }

  private getPositions(position: string, offset: number): ConnectedPosition[] {
    switch (position) {
      case 'top':
        return [
          { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -offset },
          { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: offset },
        ];
      case 'bottom':
        return [
          { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: offset },
          { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -offset },
        ];
      case 'left':
        return [
          { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -offset },
          { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: offset },
        ];
      case 'right':
        return [
          { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: offset },
          { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -offset },
        ];
      default:
        return [
          { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -offset }
        ];
    }
  }
}
