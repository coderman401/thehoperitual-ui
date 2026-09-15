import { Directive, ElementRef, HostListener, Input, Renderer2, inject, NgZone, ViewEncapsulation } from '@angular/core';

@Directive({
  selector: '[kinRipple]',
  standalone: true
})
export class KinRippleDirective {
  @Input() kinRippleColor: string = 'currentColor';
  @Input() kinRippleDisabled: boolean = false;

  private element = inject(ElementRef).nativeElement;
  private renderer = inject(Renderer2);
  private ngZone = inject(NgZone);

  constructor() {
    this.renderer.addClass(this.element, 'kin-ripple-host');
  }

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    if (this.kinRippleDisabled) return;
    this.createRipple(event.clientX, event.clientY);
  }

  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    if (this.kinRippleDisabled || event.touches.length === 0) return;
    this.createRipple(event.touches[0]?.clientX || 0, event.touches[0]?.clientY || 0);
  }

  private createRipple(clientX: number, clientY: number) {
    this.ngZone.runOutsideAngular(() => {
      const rect = this.element.getBoundingClientRect();
      const ripple = this.renderer.createElement('span');
      
      const radius = Math.max(rect.width, rect.height);
      const x = clientX - rect.left - radius / 2;
      const y = clientY - rect.top - radius / 2;

      this.renderer.addClass(ripple, 'kin-ripple');
      this.renderer.setStyle(ripple, 'width', `${radius}px`);
      this.renderer.setStyle(ripple, 'height', `${radius}px`);
      this.renderer.setStyle(ripple, 'left', `${x}px`);
      this.renderer.setStyle(ripple, 'top', `${y}px`);
      this.renderer.setStyle(ripple, 'background-color', this.kinRippleColor);

      this.renderer.appendChild(this.element, ripple);

      setTimeout(() => {
        this.renderer.removeChild(this.element, ripple);
      }, 600); // Matches CSS animation duration
    });
  }
}
