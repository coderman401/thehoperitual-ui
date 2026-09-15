import { Injectable, ApplicationRef, EnvironmentInjector, createComponent, Type, Injector, ComponentRef, InjectionToken } from '@angular/core';
import { KinOverlayRef } from './overlay-ref';

export interface KinOverlayConfig {
  data?: any;
  exitAnimationDuration?: number;
  [key: string]: any;
}

@Injectable({ providedIn: 'root' })
export class KinOverlayService {
  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector
  ) {}

  open<T, C, R>(
    contentComponent: Type<T>,
    containerComponent: Type<C>,
    config: KinOverlayConfig,
    overlayRefInstance: KinOverlayRef<R>,
    refToken: any,
    dataToken: InjectionToken<any>
  ): KinOverlayRef<R> {
    let containerRef: ComponentRef<C>;

    // Hook up the close function inside the overlayRef instance we passed in
    (overlayRefInstance as any)._setCloseFn((result?: R) => {
      if (containerRef && containerRef.instance && typeof (containerRef.instance as any).startCloseAnimation === 'function') {
        (containerRef.instance as any).startCloseAnimation();
      }
      setTimeout(() => {
        if (containerRef) {
          this.appRef.detachView(containerRef.hostView);
          containerRef.destroy();
        }
      }, config.exitAnimationDuration ?? 200);
    });

    const elementInjector = Injector.create({
      providers: [
        { provide: refToken, useValue: overlayRefInstance },
        { provide: dataToken, useValue: config.data }
      ],
      parent: this.injector
    });

    containerRef = createComponent(containerComponent, {
      environmentInjector: this.injector,
      elementInjector
    });

    this.appRef.attachView(containerRef.hostView);

    containerRef.setInput('config', config);
    containerRef.setInput('componentType', contentComponent);

    document.body.appendChild(containerRef.location.nativeElement);

    return overlayRefInstance;
  }
}
