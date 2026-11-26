import { AriaDescriber } from '@angular/cdk/a11y';
import { isPlatformBrowser } from '@angular/common';
import { OverlayRef } from '@angular/cdk/overlay';
import {
  ComponentRef, Directive, ElementRef, OnDestroy, PLATFORM_ID, effect, inject, input, signal,
} from '@angular/core';
import { ɵKinOverlayService } from '@thehoperitual/ui/core';
import { Subscription } from 'rxjs';
import { KinTooltipPanelComponent } from './tooltip-panel.component';

@Directive({
  selector: '[kinTooltip]',
  host: {
    '(pointerenter)': 'onTriggerEnter($event)',
    '(pointerleave)': 'onTriggerLeave()',
    '(focusin)': 'onFocus()',
    '(focusout)': 'onBlur()',
    '(window:keydown.escape)': 'dismiss()',
  },
})
export class KinTooltipDirective implements OnDestroy {
  readonly kinTooltip = input.required<string>();
  readonly position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly showDelay = input(0);
  readonly hideDelay = input(0);
  readonly tooltipEvent = input<'hover' | 'focus' | 'both'>('both');
  readonly tooltipClass = input('');
  readonly isOpen = signal(false);

  private readonly trigger = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly overlays = inject(ɵKinOverlayService);
  private readonly describer = inject(AriaDescriber);
  private overlay?: OverlayRef;
  private panel?: ComponentRef<KinTooltipPanelComponent>;
  private overlaySubscriptions?: Subscription;
  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private triggerHovered = false;
  private panelHovered = false;
  private triggerFocused = false;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    effect((onCleanup) => {
      const text = this.kinTooltip();
      this.describer.describe(this.trigger, text, 'tooltip');
      onCleanup(() => this.describer.removeDescription(this.trigger, text, 'tooltip'));
      this.panel?.setInput('text', text);
    });
  }

  onTriggerEnter(event: PointerEvent): void {
    if (event.pointerType === 'touch' || this.tooltipEvent() === 'focus') return;
    this.triggerHovered = true;
    this.show();
  }

  onTriggerLeave(): void {
    this.triggerHovered = false;
    this.closeIfInactive();
  }

  onFocus(): void {
    if (this.tooltipEvent() === 'hover') return;
    this.triggerFocused = true;
    this.show();
  }

  onBlur(): void {
    this.triggerFocused = false;
    this.closeIfInactive();
  }

  dismiss(): void {
    this.panelHovered = false;
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    this.dispose();
  }

  show(delay = this.showDelay()): void {
    clearTimeout(this.hideTimer);
    clearTimeout(this.showTimer);
    if (this.overlay || !this.kinTooltip().trim()) return;

    this.showTimer = setTimeout(() => {
      const { overlayRef, componentRef, positionStrategy } = this.overlays.openConnected(
        KinTooltipPanelComponent,
        { trigger: this.trigger, position: this.position(), offset: 8 },
      );
      this.overlay = overlayRef;
      this.panel = componentRef;
      this.overlaySubscriptions = new Subscription();
      this.overlaySubscriptions.add(positionStrategy.positionChanges.subscribe(({ connectionPair }) => {
        const { originX, originY, overlayX, overlayY } = connectionPair;
        const position = originY === 'top' && overlayY === 'bottom' ? 'top'
          : originY === 'bottom' && overlayY === 'top' ? 'bottom'
          : originX === 'start' && overlayX === 'end' ? 'left' : 'right';
        componentRef.setInput('position', position);
      }));
      this.overlaySubscriptions.add(componentRef.instance.pointerEntered.subscribe(() => {
        this.panelHovered = true;
        clearTimeout(this.hideTimer);
      }));
      this.overlaySubscriptions.add(componentRef.instance.pointerLeft.subscribe(() => {
        this.panelHovered = false;
        this.closeIfInactive();
      }));
      componentRef.setInput('text', this.kinTooltip());
      componentRef.setInput('size', this.size());
      componentRef.setInput('position', this.position());
      componentRef.setInput('tooltipClass', this.tooltipClass());
      overlayRef.updatePosition();
      this.isOpen.set(true);
    }, delay);
  }

  hide(delay = this.hideDelay()): void {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    if (this.overlay) this.hideTimer = setTimeout(() => this.dispose(), delay);
  }

  private closeIfInactive(): void {
    if (!this.triggerHovered && !this.panelHovered && !this.triggerFocused) {
      this.hide(Math.max(this.hideDelay(), 100));
    }
  }

  private dispose(): void {
    this.overlaySubscriptions?.unsubscribe();
    this.overlay?.dispose();
    this.overlay = undefined;
    this.panel = undefined;
    this.isOpen.set(false);
  }

  ngOnDestroy(): void {
    this.dismiss();
  }
}
