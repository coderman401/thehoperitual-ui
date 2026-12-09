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

const MIN_SIZE = 8;

function isPreset(size: unknown): size is SpinnerSize {
  return typeof size === 'string' && size in SIZE_MAP;
}

/** Presets keep their name; any other value is a diameter in px, so `size="40"` works too. */
function toSize(size: SpinnerSize | number | string): SpinnerSize | number {
  if (isPreset(size)) return size;
  const diameter = Number(size);
  return Number.isFinite(diameter) ? Math.max(diameter, MIN_SIZE) : 'md';
}

/** The ring width that suits a diameter: 2 px at 16 px up to 4 px at 64 px, in half-pixel steps. */
function defaultRingWidth(diameter: number): number {
  return Math.round((1.5 + diameter / 25.6) * 2) / 2;
}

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
  /** A preset name, or a diameter in px for any other size. */
  readonly size          = input<SpinnerSize | number, SpinnerSize | number | string>('md', { transform: toSize });
  readonly indeterminate = input<boolean>(true);
  readonly label         = input<string>('');
  readonly showLabel     = input<boolean>(false);
  /** Ring width in px. Leave empty for the width that fits `size`. */
  readonly strokeWidth   = input<number | undefined>(undefined);

  readonly svgSize = computed(() => {
    const size = this.size();
    return isPreset(size) ? SIZE_MAP[size] : size;
  });

  /** Wider than a quarter of the diameter would leave no room for the ring, so it is capped. */
  readonly ringWidth = computed(() => {
    const requested = this.strokeWidth();
    if (requested == null || !Number.isFinite(requested)) return defaultRingWidth(this.svgSize());
    return Math.min(Math.max(requested, 1), this.svgSize() / 4);
  });

  // The outer edge stays where the default ring puts it, so a wider ring grows inward and the
  // spinner keeps its diameter.
  readonly radius = computed(() => {
    const half = this.svgSize() / 2;
    return half - defaultRingWidth(this.svgSize()) - this.ringWidth() / 2;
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
      `kin-spinner--${isPreset(this.size()) ? this.size() : 'custom'}`,
      this.indeterminate() ? 'kin-spinner--indeterminate' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
