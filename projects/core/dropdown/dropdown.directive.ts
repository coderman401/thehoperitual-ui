import { Directive, ElementRef, HostListener, OnDestroy, TemplateRef, inject, input, output, signal } from '@angular/core';
import { KinOverlayService } from '@kinetic-ui/core/primitives';
import { KinDropdownPanelComponent } from './dropdown-panel.component';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[kinDropdown]',
  host: {
    '[attr.aria-expanded]': 'isOpen()',
    '[attr.aria-haspopup]': '"menu"',
  }
})
export class KinDropdownDirective implements OnDestroy {
  kinDropdown = input.required<TemplateRef<unknown>>();
  position = input<'bottom' | 'top' | 'left' | 'right'>('bottom');
  trigger = input<'click' | 'hover'>('click');
  disabled = input<boolean>(false);
  closeOnOutsideClick = input<boolean>(true);
  panelClass = input<string>('');
  
  opened = output<void>();
  closed = output<void>();

  private elementRef = inject(ElementRef);
  private overlayService = inject(KinOverlayService);

  private overlayRef: any = null;
  private componentRef: any = null;
  private backdropClickSub?: Subscription;

  private showTimeout: any;
  private hideTimeout: any;

  isOpen = signal(false);

  @HostListener('click', ['$event'])
  onClick(event: Event) {
    if (this.disabled()) return;
    if (this.trigger() === 'click') {
      event.preventDefault();
      event.stopPropagation();
      this.toggle();
    }
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.disabled()) return;
    if (this.trigger() === 'hover') {
      this.show();
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.trigger() === 'hover') {
      this.hide();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.isOpen()) {
      this.hide(0);
      this.elementRef.nativeElement.focus();
    }
  }

  toggle() {
    this.isOpen() ? this.hide(0) : this.show(0);
  }

  show(delay = 0) {
    clearTimeout(this.hideTimeout);
    if (this.isOpen() || this.disabled()) return;

    this.showTimeout = setTimeout(() => {
      this.createOverlay();
      this.isOpen.set(true);
      this.opened.emit();
    }, delay);
  }

  hide(delay = 0) {
    clearTimeout(this.showTimeout);
    if (!this.isOpen()) return;

    this.hideTimeout = setTimeout(() => {
      if (this.componentRef) {
        this.componentRef.instance.startExitAnimation();
      }

      setTimeout(() => {
        this.destroyOverlay();
        this.isOpen.set(false);
        this.closed.emit();
      }, 200); // Matches transition duration
    }, delay);
  }

  private positionSub: any = null;

  private createOverlay() {
    if (this.overlayRef) return;

    const { overlayRef, componentRef, positionStrategy } = this.overlayService.openConnected(KinDropdownPanelComponent, {
      trigger: this.elementRef.nativeElement,
      position: this.position(),
      hasBackdrop: this.trigger() === 'click' && this.closeOnOutsideClick(),
      backdropClass: 'cdk-overlay-transparent-backdrop',
      panelClass: this.panelClass(),
      offset: 8
    });

    this.overlayRef = overlayRef;
    this.componentRef = componentRef;

    if (this.overlayRef.hasAttached()) {
      this.backdropClickSub = this.overlayRef.backdropClick().subscribe(() => {
        if (this.closeOnOutsideClick()) {
          this.hide(0);
        }
      });
    }

    this.positionSub = positionStrategy.positionChanges.subscribe((change: any) => {
      let currentPos = this.position();
      const originY = change.connectionPair.originY;
      const originX = change.connectionPair.originX;

      if (originY === 'top' && change.connectionPair.overlayY === 'bottom') currentPos = 'top';
      else if (originY === 'bottom' && change.connectionPair.overlayY === 'top') currentPos = 'bottom';
      else if (originX === 'start' && change.connectionPair.overlayX === 'end') currentPos = 'left';
      else if (originX === 'end' && change.connectionPair.overlayX === 'start') currentPos = 'right';

      this.componentRef.setInput('position', currentPos);
    });

    this.componentRef.setInput('templateRef', this.kinDropdown());
    this.componentRef.setInput('position', this.position());
    this.componentRef.instance.startEnterAnimation();
  }

  private destroyOverlay() {
    if (this.backdropClickSub) {
      this.backdropClickSub.unsubscribe();
      this.backdropClickSub = undefined;
    }
    if (this.positionSub) {
      this.positionSub.unsubscribe();
      this.positionSub = null;
    }
    if (this.overlayRef) {
      this.overlayRef.detach();
      this.overlayRef.dispose();
      this.overlayRef = null;
      this.componentRef = null;
    }
  }

  ngOnDestroy() {
    clearTimeout(this.showTimeout);
    clearTimeout(this.hideTimeout);
    this.destroyOverlay();
  }
}
