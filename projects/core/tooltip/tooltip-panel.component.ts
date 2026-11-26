import { ChangeDetectionStrategy, Component, input, output, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'kin-tooltip-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './tooltip.component.scss',
  template: '{{ text() }}<span class="kin-tooltip-arrow"></span>',
  host: {
    class: 'kin-tooltip kin-tooltip-enter',
    'aria-hidden': 'true',
    '[class]': '"kin-tooltip--" + size() + " kin-tooltip--" + position() + " " + tooltipClass()',
    '(pointerenter)': 'pointerEntered.emit()',
    '(pointerleave)': 'pointerLeft.emit()',
  },
})
export class KinTooltipPanelComponent {
  readonly text = input.required<string>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  readonly tooltipClass = input('');
  readonly pointerEntered = output<void>();
  readonly pointerLeft = output<void>();
}
