import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';

export type BadgeColor = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  imports: [IconComponent],
  selector: 'kin-badge',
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
  readonly notification = input<boolean>(false);
  readonly text = input<string>('');
  readonly tag = input<boolean>(false);
  readonly icon = input<string | null>(null);

  readonly hostClasses = computed(() =>
    [
      'kin-badge',
      `kin-badge--${this.color()}`,
      `kin-badge--${this.size()}`,
      this.rounded() ? 'kin-badge--rounded' : '',
      this.notification() ? 'kin-badge--notification' : '',
      this.tag() ? 'kin-badge--tag' : '',
      this.icon() ? 'kin-badge--hasIcon' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
