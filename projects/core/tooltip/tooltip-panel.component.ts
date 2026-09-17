import { Component, ChangeDetectionStrategy, input, signal, HostBinding, HostListener, ViewEncapsulation } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'kin-tooltip-panel',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./tooltip.component.scss'],
  template: `
    <div
      class="kin-tooltip"
      [ngClass]="[
        'kin-tooltip--' + size(),
        'kin-tooltip--' + position(),
        tooltipClass()
      ]"
      [class.kin-tooltip--visible]="isVisible()"
    >
      {{ text() }}
      <div class="kin-tooltip-arrow"></div>
    </div>
  `
})
export class KinTooltipPanelComponent {
  text = input.required<string>();
  size = input<'sm' | 'md' | 'lg'>('md');
  position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  tooltipClass = input<string>('');

  isVisible = signal(false);

  startEnterAnimation() {
    // using setTimeout to ensure CSS transitions apply after rendering
    setTimeout(() => {
      this.isVisible.set(true);
    }, 10);
  }

  startExitAnimation() {
    // this.isVisible.set(false);
  }
}
