import { Component, computed, input, model, output, ViewEncapsulation } from '@angular/core';

export type BadgeColor = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'kin-badge',
  standalone: true,
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    role: 'status',
  },
})
export class BadgeComponent {
  readonly color = input<BadgeColor>('neutral');
  readonly size = input<BadgeSize>('md');
  readonly rounded = input<boolean>(true);
  readonly text = input<string>('');

  readonly hostClasses = computed(() =>
    [
      'kin-badge',
      `kin-badge--${this.color()}`,
      `kin-badge--${this.size()}`,
      this.rounded() ? 'kin-badge--rounded' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
