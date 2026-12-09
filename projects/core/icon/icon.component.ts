import {
  ChangeDetectionStrategy, Component, ElementRef, ErrorHandler, ViewEncapsulation, effect, inject, input,
} from '@angular/core';
import { KinIconRegistry } from './icon-registry';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';
export type IconColor =
  'inherit' | 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'kin-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `@if (!svgIcon()) {<ng-content />}`,
  styleUrl: './icon.component.scss',
  host: {
    '[attr.data-size]': 'size()',
    '[attr.data-color]': 'color()',
    '[attr.data-svg]': 'svgIcon() ? "" : null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
  },
})
export class IconComponent {
  private readonly registry = inject(KinIconRegistry);
  private readonly errorHandler = inject(ErrorHandler);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private svg: SVGSVGElement | null = null;

  readonly size = input<IconSize>('md');
  readonly color = input<IconColor>('inherit');
  readonly label = input('');
  /** Name of an SVG icon added to `KinIconRegistry`, as `name` or `namespace:name`. */
  readonly svgIcon = input('');

  constructor() {
    effect((onCleanup) => {
      const name = this.svgIcon();
      let stale = false;
      onCleanup(() => {
        stale = true;
      });

      this.svg?.remove();
      this.svg = null;
      // Parsing needs the DOM, so server rendering leaves the icon empty.
      if (!name || typeof DOMParser === 'undefined') return;

      const separator = name.indexOf(':');
      const namespace = separator > 0 ? name.slice(0, separator) : '';
      const iconName = separator > 0 ? name.slice(separator + 1) : name;
      this.registry.getNamedSvgIcon(iconName, namespace).then(
        (svg) => {
          if (stale) return;
          this.svg = svg;
          this.host.appendChild(svg);
        },
        (error: unknown) => {
          if (!stale) this.errorHandler.handleError(error);
        },
      );
    });
  }
}
