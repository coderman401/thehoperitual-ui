import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  effect,
  inject,
  PLATFORM_ID,
  OnDestroy,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ButtonColor, ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';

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
export class KinAlert implements OnDestroy {
  title = input<string>();
  color = input<KinAlertColor>('neutral');
  icon = input<string | null>(null);
  dismissible = input<boolean>(true);
  closeIcon = input<string>('clear');
  duration = input<number>(0);
  hasAnimation = input<boolean>(true);

  dismissed = output<void>();

  protected readonly isVisible = signal(true);
  protected readonly isRemoving = signal(false);
  private timeoutId?: ReturnType<typeof setTimeout>;
  private dismissTimer?: ReturnType<typeof setTimeout>;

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
    if (isPlatformBrowser(inject(PLATFORM_ID))) effect(() => this.startTimer());
  }

  dismiss() {
    if (this.isRemoving()) return;
    this.clearTimer();
    this.isRemoving.set(true);
    this.isVisible.set(false);
    this.dismissTimer = setTimeout(() => {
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
    clearTimeout(this.dismissTimer);
  }
}
