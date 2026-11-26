import {
  Component,
  ChangeDetectionStrategy,
  signal,
  computed,
  NgZone,
  inject,
  OnDestroy,
  HostListener,
  ElementRef,
  ViewEncapsulation,
} from '@angular/core';
import { KinAlert } from '@thehoperitual/ui/alert';
import { KinToastConfig, KinToastPosition } from './toast-config';
import { KinToastRef } from './toast-ref';

export interface ToastItem {
  id: string;
  message: string;
  config: Required<KinToastConfig>;
  ref: KinToastRef;
  /** Remaining ms on the auto-dismiss timer (for pause/resume) */
  remainingMs: number;
  /** Timestamp when the timer was last started */
  timerStartedAt: number;
  /** The active setTimeout id, or null if paused */
  timerId: ReturnType<typeof setTimeout> | null;
  /** Whether the toast is playing its exit animation */
  isRemoving: boolean;
  frozenDepth?: number;
  dataVisible?: boolean;
}

export interface ToastView {
  item: ToastItem;
  depth: number;
  isHidden: boolean;
}

@Component({
  selector: 'kin-toast-container',
  imports: [KinAlert],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './toast-container.component.scss',
  host: {
    'class': 'kin-toast-host',
  },
  template: `
    @for (position of positions; track position) {
      @if (visibleViews()[position]; as views) {
        @if (views.length) {
          <div
            class="kin-toast-region kin-toast-region--{{ position }}"
            [class.kin-toast-region--stacked]="isStacked(position)"
            [class.kin-toast-region--expanded]="expandedRegions()[position]"
            [class.kin-toast-region--top]="isTopPos(position)"
            [class.kin-toast-region--bottom]="isBottomPos(position)"
            [style.--stack-gap]="getStackGap(position)"
            [style.--toast-width]="getWidth(position)"
            [style.--visible-count]="getVisibleCount(position)"
            (mouseenter)="onRegionEnter(position)"
            (mouseleave)="onRegionLeave(position)"
            (focusin)="onRegionEnter(position)"
            (focusout)="onRegionLeave(position)">

            @for (view of views; track view.item.id) {
              <div
                class="kin-toast-wrapper"
                [class.kin-toast-wrapper--removing]="view.item.isRemoving"
                [class.kin-toast-wrapper--front]="view.depth === 0"
                [class.kin-toast-wrapper--hidden]="view.isHidden"
                [style.--depth]="view.depth">
                <kin-alert
                  [color]="view.item.config.color"
                  [title]="view.item.config.title"
                  [dismissible]="view.item.config.dismissible"
                  [closeIcon]="view.item.config.closeIcon"
                  [duration]="0"
                  [hasAnimation]="false"
                  (dismissed)="dismissToast(view.item)">
                  {{ view.item.message }}
                </kin-alert>
              </div>
            }
          </div>
        }
      }
    }
  `,
})
export class KinToastContainerComponent implements OnDestroy {
  private ngZone = inject(NgZone);
  private el = inject(ElementRef);

  toasts = signal<ToastItem[]>([]);

  /** Which regions are currently hovered / focused (expanded) */
  expandedRegions = signal<Partial<Record<KinToastPosition, boolean>>>({});
  private collapseTimeouts: Partial<Record<KinToastPosition, ReturnType<typeof setTimeout>>> = {};

  positions: KinToastPosition[] = [
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
    'center',
  ];

  // ─── Computed: grouped + capped by stackVisibleLimit ─────────

  private groupedToasts = computed(() => {
    const items = this.toasts();
    const groups: Partial<Record<KinToastPosition, ToastItem[]>> = {};
    for (const item of items) {
      const pos = item.config.position;
      if (!groups[pos]) groups[pos] = [];
      groups[pos]!.push(item);
    }
    return groups;
  });

  visibleViews = computed(() => {
    const all = this.groupedToasts();
    const result: Partial<Record<KinToastPosition, ToastView[]>> = {};
    for (const pos of this.positions) {
      const group = all[pos];
      if (!group || group.length === 0) continue;

      const isStacked = group[0]!.config.mode === 'stacked';
      const active = group.filter(t => !t.isRemoving);
      const removing = group.filter(t => t.isRemoving);
      const limit = isStacked ? Math.max(1, Math.min(group[0]!.config.stackVisibleLimit, 8)) : 999;

      const activeViews: ToastView[] = active.map((item, idx) => {
        const depth = isStacked ? active.length - 1 - idx : 0;
        return {
          item,
          depth,
          isHidden: depth >= limit
        };
      });

      const removingViews: ToastView[] = removing.map(item => ({
        item,
        depth: item.frozenDepth ?? 0,
        isHidden: (item.frozenDepth ?? 0) >= limit
      }));

      // Combine and maintain original chronological order for DOM stability
      result[pos] = [...activeViews, ...removingViews].sort((a, b) =>
        group.findIndex(t => t.id === a.item.id) - group.findIndex(t => t.id === b.item.id)
      );
    }
    return result;
  });

  getVisibleCount(position: KinToastPosition): number {
    const group = this.groupedToasts()[position];
    if (!group || group.length === 0) return 0;
    const limit = group[0]!.config.mode === 'stacked' ? Math.max(1, Math.min(group[0]!.config.stackVisibleLimit, 8)) : 999;
    return Math.min(group.length, limit);
  }

  // ─── Template helpers (pure, no state) ──────────────────────

  isStacked(position: KinToastPosition): boolean {
    const group = this.groupedToasts()[position];
    if (!group || group.length === 0) return false;
    return group[0]!.config.mode === 'stacked';
  }

  isTopPos(position: KinToastPosition): boolean {
    return position.startsWith('top');
  }

  isBottomPos(position: KinToastPosition): boolean {
    return position.startsWith('bottom');
  }

  getStackGap(position: KinToastPosition): string {
    const group = this.groupedToasts()[position];
    return group?.[0]?.config.stackGap ?? '0.75rem';
  }

  getWidth(position: KinToastPosition): string {
    const group = this.groupedToasts()[position];
    return group?.[0]?.config.width ?? '24rem';
  }

  // ─── Public API for the service ──────────────────────────────

  addToast(toast: ToastItem) {
    this.startTimer(toast);
    this.toasts.update((current) => [...current, toast]);
  }

  removeToast(toastId: string) {
    const toast = this.toasts().find((t) => t.id === toastId);
    if (!toast || toast.isRemoving) return;

    this.clearTimer(toast);

    let depth = 0;
    const pos = toast.config.position;
    const group = this.groupedToasts()[pos];
    if (group && group?.[0]?.config.mode === 'stacked') {
      const active = group.filter((t) => !t.isRemoving);
      const limit = Math.max(1, Math.min(group[0].config.stackVisibleLimit, 8));
      const visible = active.slice(-limit);
      const idx = visible.findIndex((t) => t.id === toastId);
      if (idx !== -1) {
        depth = visible.length - 1 - idx;
      }
    }

    // Mark as removing for exit animation, preserving its visual depth
    this.toasts.update((current) =>
      current.map((t) => (t.id === toastId ? { ...t, isRemoving: true, frozenDepth: depth } : t)),
    );

    // Remove from DOM after animation completes
    setTimeout(() => {
      this.toasts.update((current) => current.filter((t) => t.id !== toastId));
    }, 320);
  }

  dismissToast(toast: ToastItem) {
    toast.ref.dismiss();
  }

  // ─── Hover pause / resume ────────────────────────────────────

  onRegionEnter(position: KinToastPosition) {
    if (this.collapseTimeouts[position]) {
      clearTimeout(this.collapseTimeouts[position]);
      delete this.collapseTimeouts[position];
    }
    this.expandedRegions.update((r) => ({ ...r, [position]: true }));
    const group = this.groupedToasts()[position];
    if (group) {
      for (const toast of group) {
        this.pauseTimer(toast);
      }
    }
  }

  onRegionLeave(position: KinToastPosition) {
    this.collapseTimeouts[position] = setTimeout(() => {
      // Robust physical hover check: if the mouse is still actually inside the region
      // (e.g. it fell through a gap momentarily or an element animated out),
      // do not collapse! This ignores fake mouseleave events.
      const regionEl = this.el.nativeElement.querySelector(`.kin-toast-region--${position}`);
      if (regionEl && regionEl.matches(':hover')) {
        return;
      }

      this.expandedRegions.update((r) => ({ ...r, [position]: false }));
      const group = this.groupedToasts()[position];
      if (group) {
        for (const toast of group) {
          this.resumeTimer(toast);
        }
      }
    }, 400);
  }

  // ─── Timer management ────────────────────────────────────────

  private startTimer(toast: ToastItem) {
    if (toast.config.duration <= 0) return;
    toast.remainingMs = toast.config.duration;
    toast.timerStartedAt = Date.now();
    this.ngZone.runOutsideAngular(() => {
      toast.timerId = setTimeout(() => {
        this.ngZone.run(() => this.dismissToast(toast));
      }, toast.remainingMs);
    });
  }

  private pauseTimer(toast: ToastItem) {
    if (toast.timerId === null) return;
    clearTimeout(toast.timerId);
    toast.timerId = null;
    const elapsed = Date.now() - toast.timerStartedAt;
    toast.remainingMs = Math.max(0, toast.remainingMs - elapsed);
  }

  private resumeTimer(toast: ToastItem) {
    if (toast.config.duration <= 0 || toast.remainingMs <= 0) return;
    if (toast.isRemoving) return;
    toast.timerStartedAt = Date.now();
    this.ngZone.runOutsideAngular(() => {
      toast.timerId = setTimeout(() => {
        this.ngZone.run(() => this.dismissToast(toast));
      }, toast.remainingMs);
    });
  }

  private clearTimer(toast: ToastItem) {
    if (toast.timerId !== null) {
      clearTimeout(toast.timerId);
      toast.timerId = null;
    }
  }

  ngOnDestroy() {
    for (const toast of this.toasts()) {
      this.clearTimer(toast);
    }
  }
}
