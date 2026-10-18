import { Injectable, Type, Injector, ComponentRef, InjectionToken, inject } from '@angular/core';
import { Overlay, OverlayConfig, ConnectedPosition, FlexibleConnectedPositionStrategy } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { KinOverlayRef } from './overlay-ref';

export interface KinOverlayConfig {
  data?: any;
  exitAnimationDuration?: number;
  [key: string]: any;
}

export interface KinConnectedOverlayConfig {
  trigger: HTMLElement;
  position: 'top' | 'bottom' | 'left' | 'right';
  panelClass?: string | string[];
  backdropClass?: string | string[];
  hasBackdrop?: boolean;
  data?: any;
  offset?: number;
  width?: string | number;
  minWidth?: string | number;
}

@Injectable({ providedIn: 'root' })
export class KinOverlayService {
  private overlay = inject(Overlay);
  private injector = inject(Injector);

  /**
   * Global overlay used by Dialog, BottomSheet etc.
   */
  open<T, C, R>(
    contentComponent: Type<T>,
    containerComponent: Type<C>,
    config: KinOverlayConfig,
    overlayRefInstance: KinOverlayRef<R>,
    refToken: any,
    dataToken: InjectionToken<any>
  ): KinOverlayRef<R> {

    // Global position strategy for backwards compatibility with dialog/bottomsheet
    const positionStrategy = this.overlay.position().global();

    const overlayConfig = new OverlayConfig({
      positionStrategy,
      hasBackdrop: false, // existing components render their own backdrops
      scrollStrategy: this.overlay.scrollStrategies.noop()
    });

    const overlayRef = this.overlay.create(overlayConfig);

    const elementInjector = Injector.create({
      providers: [
        { provide: refToken, useValue: overlayRefInstance },
        { provide: dataToken, useValue: config.data }
      ],
      parent: this.injector
    });

    const portal = new ComponentPortal(containerComponent, null, elementInjector);
    const containerRef = overlayRef.attach(portal);

    containerRef.setInput('config', config);
    containerRef.setInput('componentType', contentComponent);

    // Hook up the close function inside the overlayRef instance we passed in
    (overlayRefInstance as any)._setCloseFn((result?: R) => {
      if (containerRef && containerRef.instance && typeof (containerRef.instance as any).startCloseAnimation === 'function') {
        (containerRef.instance as any).startCloseAnimation();
      }
      setTimeout(() => {
        if (overlayRef) {
          overlayRef.detach();
          overlayRef.dispose();
        }
      }, config.exitAnimationDuration ?? 200);
    });

    return overlayRefInstance;
  }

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
