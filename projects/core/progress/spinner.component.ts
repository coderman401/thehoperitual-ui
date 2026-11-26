import { Component, ChangeDetectionStrategy, ViewEncapsulation, input, computed } from '@angular/core';

export type SpinnerColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral';
export type SpinnerSize  = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_MAP: Record<SpinnerSize, number> = {
  xs: 16,
  sm: 24,
  md: 36,
  lg: 48,
  xl: 64,
};

const STROKE_MAP: Record<SpinnerSize, number> = {
  xs: 2,
  sm: 2.5,
  md: 3,
  lg: 3.5,
  xl: 4,
};

@Component({
  selector: 'kin-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './spinner.component.html',
  styleUrl:    './spinner.component.scss',
  host: {
    '[class]': 'hostClasses()',
    role: 'progressbar',
    '[attr.aria-label]':     'label() || "Loading"',
    '[attr.aria-busy]':      'indeterminate()',
    '[attr.aria-valuenow]':  'indeterminate() ? null : value()',
    '[attr.aria-valuemin]':  'indeterminate() ? null : 0',
    '[attr.aria-valuemax]':  'indeterminate() ? null : max()',
  },
})
export class SpinnerComponent {
  readonly value         = input<number>(0);
  readonly max           = input<number>(100);
  readonly color         = input<SpinnerColor>('primary');
  readonly size          = input<SpinnerSize>('md');
  readonly indeterminate = input<boolean>(true);
  readonly label         = input<string>('');
  readonly showLabel     = input<boolean>(false);

  readonly svgSize     = computed(() => SIZE_MAP[this.size()]);
  readonly strokeWidth = computed(() => STROKE_MAP[this.size()]);

  readonly radius = computed(() => {
    const half = this.svgSize() / 2;
    return half - this.strokeWidth() * 1.5;
  });

  readonly circumference = computed(() => 2 * Math.PI * this.radius());

  readonly percent = computed(() =>
    Math.min(100, Math.max(0, (this.value() / this.max()) * 100)),
  );

  readonly dashOffset = computed(() =>
    this.circumference() * (1 - this.percent() / 100),
  );

  readonly hostClasses = computed(() =>
    [
      'kin-spinner',
      `kin-spinner--${this.color()}`,
      `kin-spinner--${this.size()}`,
      this.indeterminate() ? 'kin-spinner--indeterminate' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
