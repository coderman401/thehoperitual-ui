import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Projects content before the control. Pure icon glyphs (Material Symbols) are hidden from
 * assistive technology; interactive content stays reachable.
 */
@Directive({
  selector: '[kinPrefix]',
  host: { '[attr.aria-hidden]': 'isIconGlyph ? "true" : null' },
})
export class KinPrefix {
  protected readonly isIconGlyph = /material-symbols/.test(
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.className,
  );
}
