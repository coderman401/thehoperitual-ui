import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  effect,
  OnInit,
  OnDestroy,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ButtonColor, ButtonComponent } from '@kinetic-ui/core/button';
import { IconComponent } from '@kinetic-ui/core/icon';

export type KinAlertColor =
  'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'contrast';

@Component({
  selector: 'kin-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': 'role()',
  },
  imports: [IconComponent, ButtonComponent],
})
export class KinAlert implements OnInit, OnDestroy {
  title = input<string>();
  color = input<KinAlertColor>('neutral');
  icon = input<string | null>(null);
  dismissible = input<boolean>(true);
  closeIcon = input<string>('clear');
  duration = input<number>(0);
  hasAnimation = input<boolean>(true);

  dismissed = output<void>();

  protected readonly isVisible = signal(false);
  protected readonly isRemoving = signal(false);
  private timeoutId: any;

  role = computed(() => {
    const c = this.color();
    if (c === 'danger' || c === 'warning') {
      return 'alert';
    }
    return 'status';
  });

  closeIconColor = computed(() => {
    return this.color() === 'contrast'
      ? 'neutral'
      : this.color() === 'info'
        ? 'secondary'
        : (this.color() as ButtonColor);
  });

  displayIcon = computed(() => {
    if (!this.icon()) {
      switch (this.color()) {
        case 'success':
          return 'check_circle';
        case 'info':
          return 'info';
        case 'warning':
          return 'warning';
        case 'danger':
          return 'error';
        case 'contrast':
          return 'info';
        case 'neutral':
          return 'info';
        default:
          return 'info';
      }
    }
    return this.icon();
  });

  hostClasses = computed(() =>
    [
      'kin-alert',
      `kin-alert--${this.color()}`,
      this.dismissible() ? 'kin-alert--dismissible' : '',
      this.isVisible() ? 'kin-alert--open' : '',
      this.isRemoving() ? 'kin-alert--removing' : '',
      this.hasAnimation() ? 'kin-alert--animate' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  constructor() {
    effect(() => {
      this.startTimer();
    });
  }

  ngOnInit() {
    // Trigger grid-template-rows animation on next frame so it expands smoothly
    requestAnimationFrame(() => {
      this.isVisible.set(true);
    });
  }

  dismiss() {
    if (this.isRemoving()) return;
    this.clearTimer();
    this.isRemoving.set(true);
    this.isVisible.set(false);
    setTimeout(() => {
      this.dismissed.emit();
    }, 300);
  }

  private startTimer() {
    this.clearTimer();
    const duration = this.duration();
    if (duration > 0) {
      this.timeoutId = setTimeout(() => {
        this.dismiss();
      }, duration);
    }
  }

  private clearTimer() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }

  ngOnDestroy() {
    this.clearTimer();
  }
}
