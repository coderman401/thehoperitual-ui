import {
  ApplicationRef,
  createComponent,
  Directive,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  input,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { BadgeComponent, BadgeColor, BadgeSize } from './badge.component';

export type BadgePosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

const POSITION_CLASSES: BadgePosition[] = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];

@Directive({
  selector: '[kinBadge]',
  host: {
    class: 'kin-badge-host',
  },
})
export class BadgeDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly appRef = inject(ApplicationRef);
  private readonly envInjector = inject(EnvironmentInjector);

  /** Badge label text. */
  readonly text = input<string>('');
  /** Semantic color of the badge. */
  readonly color = input<BadgeColor>('primary');
  /** Size of the badge. Defaults to sm which works well for notification dots. */
  readonly size = input<BadgeSize>('sm');
  /** Whether to use pill (fully-rounded) corners. */
  readonly rounded = input<boolean>(true);
  /** Which corner of the host element to position the badge at. */
  readonly position = input<BadgePosition>('top-right');

  private badgeRef: ReturnType<typeof createComponent<BadgeComponent>> | null = null;

  constructor() {
    // Reactively sync all inputs to the dynamic badge whenever they change.
    effect(() => {
      const text = this.text();
      const color = this.color();
      const size = this.size();
      const rounded = this.rounded();
      const position = this.position();

      if (!this.badgeRef) return;

      this.badgeRef.setInput('text', text);
      this.badgeRef.setInput('color', color);
      this.badgeRef.setInput('size', size);
      this.badgeRef.setInput('rounded', rounded);

      // Swap position class
      const badgeEl = this.badgeRef.location.nativeElement as HTMLElement;
      POSITION_CLASSES.forEach(p => badgeEl.classList.remove(`kin-badge--pos-${p}`));
      badgeEl.classList.add(`kin-badge--pos-${position}`);

      this.badgeRef.changeDetectorRef.detectChanges();
    });
  }

  ngOnInit(): void {
    // Create the BadgeComponent dynamically and wire it into Angular.
    this.badgeRef = createComponent(BadgeComponent, {
      environmentInjector: this.envInjector,
    });

    // Seed initial inputs before first detectChanges.
    this.badgeRef.setInput('text', this.text());
    this.badgeRef.setInput('color', this.color());
    this.badgeRef.setInput('size', this.size());
    this.badgeRef.setInput('rounded', this.rounded());

    // Register with the root app change detection tree.
    this.appRef.attachView(this.badgeRef.hostView);

    // Apply the absolute-positioning class.
    const badgeEl = this.badgeRef.location.nativeElement as HTMLElement;
    badgeEl.classList.add('kin-badge--positioned', 'kin-badge--notification', `kin-badge--pos-${this.position()}`);

    this.badgeRef.changeDetectorRef.detectChanges();

    // Append to the host element so it sits inside the relative container.
    this.el.nativeElement.appendChild(badgeEl);
  }

  ngOnDestroy(): void {
    if (this.badgeRef) {
      this.appRef.detachView(this.badgeRef.hostView);
      this.badgeRef.destroy();
      this.badgeRef = null;
    }
  }
}
