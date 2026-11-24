import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';
export type IconColor =
  'inherit' | 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'kin-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: '<ng-content />',
  styleUrl: './icon.component.scss',
  host: {
    '[attr.data-size]': 'size()',
    '[attr.data-color]': 'color()',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
  },
})
export class IconComponent {
  readonly size = input<IconSize>('md');
  readonly color = input<IconColor>('inherit');
  readonly label = input('');
}
