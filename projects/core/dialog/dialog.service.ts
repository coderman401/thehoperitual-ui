import {
  Injectable,
  ApplicationRef,
  EnvironmentInjector,
  createComponent,
  Type,
  Injector,
  ComponentRef,
} from '@angular/core';
import { KinDialogConfig } from './dialog-config';
import { KinDialogRef } from './dialog-ref';
import { KIN_DIALOG_DATA } from './dialog-tokens';
import { KinDialogContainerComponent } from './dialog-container.component';

@Injectable({ providedIn: 'root' })
export class KinDialog {
  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector
  ) {}

  open<T, D = any, R = any>(component: Type<T>, config?: KinDialogConfig<D>): KinDialogRef<R> {
    const dialogConfig: KinDialogConfig<D> = {
      size: 'md',
      hasBackdrop: true,
      closeOnEsc: true,
      position: 'center',
      ...config,
    };

    let containerRef: ComponentRef<KinDialogContainerComponent>;

    // Create the dialog ref
    const dialogRef = new KinDialogRef<R>((result?: R) => {
      // Initiate close animation
      containerRef.instance.startCloseAnimation();
      setTimeout(() => {
        this.appRef.detachView(containerRef.hostView);
        containerRef.destroy();
      }, dialogConfig.exitAnimationDuration ?? 200);
    });

    // Create the custom injector for the dynamic component
    const elementInjector = Injector.create({
      providers: [
        { provide: KinDialogRef, useValue: dialogRef },
        { provide: KIN_DIALOG_DATA, useValue: dialogConfig.data },
      ],
      parent: this.injector,
    });

    // Create the container
    containerRef = createComponent(KinDialogContainerComponent, {
      environmentInjector: this.injector,
      elementInjector,
    });

    // Attach container to Angular so change detection runs
    this.appRef.attachView(containerRef.hostView);

    // Pass inputs to container
    containerRef.setInput('config', dialogConfig);
    containerRef.setInput('componentType', component);

    // Append to body
    document.body.appendChild(containerRef.location.nativeElement);

    return dialogRef;
  }
}
