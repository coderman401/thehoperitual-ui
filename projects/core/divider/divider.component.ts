import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  computed,
} from '@angular/core';

export type DividerLayout = 'horizontal' | 'vertical';
export type DividerType = 'solid' | 'dashed' | 'dotted';
export type DividerAlign = 'start' | 'center' | 'end';

@Component({
  selector: 'kin-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
  host: {
    '[class]': 'hostClasses()',
    role: 'separator',
    '[attr.aria-orientation]': 'layout()',
  },
})
export class DividerComponent {
  /** Axis of the divider line. */
  readonly layout = input<DividerLayout>('horizontal');

  /** Border style of the divider line. */
  readonly type = input<DividerType>('solid');

  /**
   * Alignment of the label / projected content relative to the line.
   * `undefined` (default) centres the content (equal flex-grow on both lines).
   */
  readonly align = input<DividerAlign | undefined>(undefined);

  /**
   * Convenience plain-text label (e.g. `"OR"`).
   * For richer content — icons, badges — project via `<ng-content>` instead.
   */
  readonly label = input<string>('');

  readonly hostClasses = computed(() =>
    [
      'kin-divider',
      `kin-divider--${this.layout()}`,
      `kin-divider--${this.type()}`,
      this.align() ? `kin-divider--align-${this.align()}` : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
