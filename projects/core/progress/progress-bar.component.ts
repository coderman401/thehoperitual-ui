import { Component, ChangeDetectionStrategy, ViewEncapsulation, input, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';

export type ProgressColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type ProgressSize  = 'xs' | 'sm' | 'md' | 'lg';

@Component({
  selector: 'kin-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [DecimalPipe],
  templateUrl: './progress-bar.component.html',
  styleUrl:    './progress-bar.component.scss',
  host: {
    '[class]': 'hostClasses()',
    role: 'progressbar',
    '[attr.aria-valuenow]':  'indeterminate() ? null : value()',
    '[attr.aria-valuemin]':  'indeterminate() ? null : 0',
    '[attr.aria-valuemax]':  'indeterminate() ? null : max()',
    '[attr.aria-label]':     'label() || "Progress"',
    '[attr.aria-busy]':      'indeterminate()',
  },
})
export class ProgressBarComponent {
  readonly value         = input<number>(0);
  readonly max           = input<number>(100);
  readonly color         = input<ProgressColor>('primary');
  readonly size          = input<ProgressSize>('md');
  readonly indeterminate = input<boolean>(false);
  readonly label         = input<string>('');
  readonly showLabel     = input<boolean>(false);
  readonly striped       = input<boolean>(false);

  readonly percent = computed(() =>
    Math.min(100, Math.max(0, (this.value() / this.max()) * 100)),
  );

  readonly hostClasses = computed(() =>
    [
      'kin-progress-bar',
      `kin-progress-bar--${this.color()}`,
      `kin-progress-bar--${this.size()}`,
      this.indeterminate() ? 'kin-progress-bar--indeterminate' : '',
      this.striped()       ? 'kin-progress-bar--striped'       : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
