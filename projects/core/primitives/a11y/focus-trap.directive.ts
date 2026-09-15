import { Directive, ElementRef, HostListener, Input, inject, AfterViewInit } from '@angular/core';

const TABBABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'button:not([disabled])',
  'iframe',
  'object',
  'embed',
  '[contenteditable]',
  '[tabindex]:not([tabindex^="-"])'
].join(',');

@Directive({
  selector: '[kinFocusTrap]',
  standalone: true
})
export class KinFocusTrapDirective implements AfterViewInit {
  @Input() kinFocusTrapActive = true;
  private element = inject(ElementRef).nativeElement as HTMLElement;

  ngAfterViewInit() {
    if (this.kinFocusTrapActive) {
      this.focusFirstElement();
    }
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (!this.kinFocusTrapActive || event.key !== 'Tab') return;

    const tabbable = Array.from(this.element.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR));
    if (tabbable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = tabbable[0];
    const last = tabbable[tabbable.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first || document.activeElement === this.element) {
        last?.focus();
        event.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first?.focus();
        event.preventDefault();
      }
    }
  }

  private focusFirstElement() {
    const tabbable = this.element.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR);
    if (tabbable.length > 0) {
      tabbable[0]?.focus();
    } else {
      this.element.focus();
    }
  }
}
