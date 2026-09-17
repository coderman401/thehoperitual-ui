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
} from '@angular/core';

export type KinAlertColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'neutral'
  | 'offline';

@Component({
  selector: 'kin-alert',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './alert.component.scss',
  host: {
    '[class]': '"kin-alert kin-alert--" + color()',
    '[class.kin-alert--dismissable]': 'dismissable()',
    '[class.kin-alert--open]': 'isVisible()',
    '[attr.role]': 'role()',
  },
  template: `
    <div class="kin-alert-layout">
      <div class="kin-alert-icon-container" aria-hidden="true">
        <ng-content select="[kin-alert-icon]">
          <!-- Default icons based on color -->
          @switch (color()) {
            @case ('success') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            }
            @case ('info') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            }
            @case ('warning') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            }
            @case ('error') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
            }
            @case ('offline') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
            }
            @case ('neutral') {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            }
            @default {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            }
          }
        </ng-content>
      </div>

      <div class="kin-alert-content">
        @if (title()) {
          <div class="kin-alert-title">{{ title() }}</div>
        }
        <div class="kin-alert-message">
          <ng-content></ng-content>
        </div>
      </div>

      @if (dismissable()) {
        <button class="kin-alert-close" (click)="dismiss()" aria-label="Dismiss alert">
          @if (closeIcon()) {
            <ng-content select="[kin-alert-close-icon]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kin-icon-sm"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </ng-content>
          }
        </button>
      }
    </div>
  `,
})
export class KinAlert implements OnInit, OnDestroy {
  title = input<string>();
  color = input<KinAlertColor>('neutral');
  dismissable = input<boolean>(false);
  closeIcon = input<boolean>(true);
  duration = input<number>(0);

  dismissed = output<void>();

  isVisible = signal(false);
  isRemoving = signal(false);
  private timeoutId: any;

  role = computed(() => {
    const c = this.color();
    if (c === 'error' || c === 'warning' || c === 'offline') {
      return 'alert';
    }
    return 'status';
  });

  hostClasses = computed(() => {
    const classes = ['kin-alert', `kin-alert--${this.color()}`];
    if (this.dismissable()) {
      classes.push('kin-alert--dismissable');
    }
    return classes.join(' ');
  });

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
    this.isVisible.set(false); // Triggers collapse animation
    // Allow the CSS transition (300ms) to complete before notifying parent to destroy it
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
