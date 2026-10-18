import { Directive, ElementRef, HostListener, OnDestroy, inject, input, signal } from '@angular/core';
import { KinOverlayService } from '@kinetic-ui/core/primitives';
import { KinTooltipPanelComponent } from './tooltip-panel.component';

@Directive({
  selector: '[kinTooltip]',
  host: {
    '[attr.aria-describedby]': 'isOpen() ? tooltipId : null',
    '(mouseenter)': 'onMouseEnter($event)',
  }
})
export class KinTooltipDirective implements OnDestroy {
  kinTooltip = input.required<string>();
  position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  size = input<'sm' | 'md' | 'lg'>('md');
  showDelay = input<number>(0);
  hideDelay = input<number>(0);
  tooltipEvent = input<'hover' | 'focus' | 'both'>('both');
  tooltipClass = input<string>('');

  private elementRef = inject(ElementRef);
  private overlayService = inject(KinOverlayService);

  private overlayRef: any = null;
  private componentRef: any = null;

  private showTimeout: any;
  private hideTimeout: any;

  isOpen = signal(false);
  tooltipId = `kin-tooltip-${Math.random().toString(36).substr(2, 9)}`;

  onMouseEnter(event: Event) {
    if (this.tooltipEvent() === 'hover' || this.tooltipEvent() === 'both') {
      this.show();
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.tooltipEvent() === 'hover' || this.tooltipEvent() === 'both') {
      this.hide();
    }
  }

  @HostListener('focus')
  onFocus() {
    if (this.tooltipEvent() === 'focus' || this.tooltipEvent() === 'both') {
      this.show();
    }
  }

  @HostListener('blur')
  onBlur() {
    if (this.tooltipEvent() === 'focus' || this.tooltipEvent() === 'both') {
      this.hide();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.isOpen()) {
      this.hide(0);
    }
  }

  show(delay = this.showDelay()) {
    clearTimeout(this.hideTimeout);

    if (this.isOpen()) return;

    this.showTimeout = setTimeout(() => {
      this.createOverlay();
      this.isOpen.set(true);
    }, delay);
  }

  hide(delay = this.hideDelay()) {
    clearTimeout(this.showTimeout);

    if (!this.isOpen()) return;

    this.hideTimeout = setTimeout(() => {
      if (this.componentRef) {
        this.componentRef.instance.startExitAnimation();
      }

      setTimeout(() => {
        this.destroyOverlay();
        this.isOpen.set(false);
      }, 200); // Matches transition duration
    }, delay);
  }

  private positionSub: any = null;

  private createOverlay() {
    if (this.overlayRef) return;

    const { overlayRef, componentRef, positionStrategy } = this.overlayService.openConnected(KinTooltipPanelComponent, {
      trigger: this.elementRef.nativeElement,
      position: this.position(),
      offset: 8
    });

    this.overlayRef = overlayRef;
    this.componentRef = componentRef;

    // Listen to position changes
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

    // Pass inputs
    this.componentRef.setInput('text', this.kinTooltip());
    this.componentRef.setInput('size', this.size());
    this.componentRef.setInput('position', this.position());
    this.componentRef.setInput('tooltipClass', this.tooltipClass());

    // Set ID for aria-describedby
    this.overlayRef.overlayElement.id = this.tooltipId;

    this.componentRef.instance.startEnterAnimation();
  }

  private destroyOverlay() {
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
