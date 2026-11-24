
import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  computed,
  Directive,
  inject,
  contentChild,
  effect,
  ElementRef,
  Renderer2,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { IconComponent } from '@kinetic-ui/core/icon';

/**
 * Marker directive for custom BlockUI content.
 * Usage: `<div kinBlockContent>...</div>`
 */
@Directive({
  selector: '[kinBlockContent]',
})
export class KinBlockContentDirective {}

@Component({
  imports: [IconComponent],
  selector: 'kin-block-ui',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './block-ui.component.html',
  styleUrl: './block-ui.component.scss',
  host: {
    '[class]': 'hostClasses()',
    '[attr.aria-busy]': 'blocked() ? true : null',
  },
})
export class BlockUIComponent implements OnInit {
  /** When true, renders the blocking overlay. */
  readonly blocked = input<boolean>(false);

  /**
   * The target container to block. If provided, the BlockUI component will dynamically
   * append itself inside the target element. Accepts an HTMLElement, ElementRef, or Component instance.
   */
  readonly target = input<HTMLElement | ElementRef | any>(null);

  /**
   * When true, the backdrop uses `position: fixed` to cover the entire viewport.
   * Ideal for full-page loading / maintenance states.
   */
  readonly fullPage = input<boolean>(false);

  /**
   * Material Symbol icon name shown in the overlay center.
   * Set to `null` to hide the icon entirely.
   * Ignored when custom content is projected via `kinBlockContent`.
   */
  readonly icon = input<string | null>('lock');

  /**
   * Short text shown below the icon (e.g. "Out of Stock", "Loading…").
   * Ignored when custom content is projected via `kinBlockContent`.
   */
  readonly message = input<string>('');

  /** Detect custom content via the marker directive */
  readonly hasCustomContent = contentChild(KinBlockContentDirective);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private originalParent: HTMLElement | null = null;

  constructor() {
    effect(() => {
      let targetEl = this.target();
      if (!this.isBrowser) return;

      // Extract native element if target is an ElementRef or Component instance
      if (targetEl && targetEl.nativeElement) {
        targetEl = targetEl.nativeElement;
      } else if (targetEl && targetEl.el?.nativeElement) {
        // Fallback for some components that expose 'el'
        targetEl = targetEl.el.nativeElement;
      } else if (targetEl && typeof targetEl.constructor !== 'function' && !(targetEl instanceof HTMLElement)) {
        // If they pass an arbitrary component that doesn't expose ElementRef easily, 
        // we might not find it unless we do some hacks.
        // As a safeguard:
      }

      if (targetEl) {
        // Move host into target
        this.renderer.appendChild(targetEl, this.el.nativeElement);
        // Apply position: relative to target if it's static
        const position = window.getComputedStyle(targetEl).position;
        if (position === 'static') {
          this.renderer.setStyle(targetEl, 'position', 'relative');
        }
      } else if (this.originalParent) {
        // Restore to original parent if target is nullified
        this.renderer.appendChild(this.originalParent, this.el.nativeElement);
      }
    });
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.originalParent = this.el.nativeElement.parentElement;
    }
  }

  readonly hostClasses = computed(() =>
    [
      'kin-block-ui',
      this.blocked() ? 'kin-block-ui--active' : '',
      this.fullPage() ? 'kin-block-ui--full-page' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
