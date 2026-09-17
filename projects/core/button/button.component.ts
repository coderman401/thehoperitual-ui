import { Component, computed, ElementRef, input, ViewEncapsulation } from '@angular/core';

export type ButtonVariant =
  'raised' | 'filled' | 'outlined' | 'text' | 'gradient' | 'link' | 'icon';
export type ButtonColor = 'primary' | 'secondary' | 'info' | 'danger' | 'success' | 'warning' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  // kinlied to native <button> and <a> elements — preserves semantics and form behaviour
  selector: 'button[kinButton], a[kinButton], button[kin-button], a[kin-button]',
  standalone: true,
  styleUrl: './button.component.scss',
  templateUrl: './button.component.html',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    '[attr.disabled]': 'isButton() ? (isDisabled() || null) : null',
    '[attr.aria-busy]': 'loading()',
    '[attr.aria-disabled]': 'isDisabled()',
  },
})
export class ButtonComponent {
  constructor(private hostRef: ElementRef<HTMLElement>) { }

  isButton() {
    return this.hostRef.nativeElement.tagName?.toLowerCase() === 'button';
  }
  readonly variant = input<ButtonVariant>('raised');
  readonly color = input<ButtonColor>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly roundCorner = input<boolean>(false);
  readonly readonly = input<boolean>(false);

  readonly isDisabled = computed(() => this.disabled() || this.loading());

  readonly hostClasses = computed(() =>
    [
      'kin-btn',
      `kin-btn--${this.variant()}`,
      `kin-btn--${this.color()}`,
      `kin-btn--${this.size()}`,
      this.loading() ? 'kin-btn--loading' : '',
      this.fullWidth() ? 'kin-btn--full-width' : '',
      this.roundCorner() ? 'kin-btn--round' : '',
      this.readonly() ? 'kin-btn--readonly' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
