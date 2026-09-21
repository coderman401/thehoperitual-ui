import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  computed,
} from '@angular/core';

export type SkeletonShape = 'rectangle' | 'circle';

/** Predefined border-radius token keys (maps to var(--radius-{key})). */
const RADIUS_TOKENS = new Set([
  'xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', 'full',
]);

@Component({
  selector: 'kin-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  // Empty host element — the host IS the skeleton.
  template: '',
  styleUrl: './skeleton.component.scss',
  host: {
    '[class]': 'hostClasses()',
    '[style.width]': 'computedWidth()',
    '[style.height]': 'computedHeight()',
    '[style.--kin-skeleton-radius]': 'computedRadius()',
    'aria-hidden': 'true',
    'aria-busy': 'true',
  },
})
export class SkeletonComponent {
  /** Shape of the skeleton element. */
  readonly shape = input<SkeletonShape>('rectangle');

  /**
   * Border radius — accepts a token key (e.g. 'md', 'lg', 'full')
   * or any raw CSS value (e.g. '8px', '50%').
   * Ignored for `circle` which always uses full-round corners.
   */
  readonly borderRadius = input<string>('xs');

  /**
   * Sets both width and height to the same value (e.g. '48px', '3rem').
   * When provided, overrides separate `width` and `height` inputs.
   * Useful for `circle` and `square` shapes.
   */
  readonly size = input<string>('');

  /** Width of the skeleton. Applies when `size` is not set. Default: `100%`. */
  readonly width = input<string>('100%');

  /** Height of the skeleton. Applies when `size` is not set. Default: `1rem`. */
  readonly height = input<string>('1rem');

  readonly computedRadius = computed(() => {
    // Circle always uses full-round corners via CSS — skip the custom property.
    if (this.shape() === 'circle') return null;
    const br = this.borderRadius();
    return RADIUS_TOKENS.has(br) ? `var(--radius-${br})` : br;
  });

  readonly computedWidth = computed(() => {
    const s = this.size();
    if (s) return s;
    // For circle/square without explicit size, fall back to a sensible default
    return this.shape() === 'rectangle' ? this.width() : '3rem';
  });

  readonly computedHeight = computed(() => {
    const s = this.size();
    if (s) return s;
    return this.shape() === 'rectangle' ? this.height() : this.computedWidth();
  });

  readonly hostClasses = computed(() =>
    ['kin-skeleton', `kin-skeleton--${this.shape()}`].join(' '),
  );
}
