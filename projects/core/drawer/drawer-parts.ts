import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, inject, input } from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';
import { KinDrawerRef } from './drawer-ref';

/** Closes the drawer it sits in, with an optional result: `<button [kinDrawerClose]="'saved'">`. */
@Directive({
  selector: '[kinDrawerClose]',
  host: { '(click)': 'close()' },
})
export class KinDrawerCloseDirective {
  readonly kinDrawerClose = input<unknown>();
  private readonly drawerRef = inject(KinDrawerRef, { optional: true });

  protected close(): void {
    // The bare attribute passes an empty string, which means "no result".
    const result = this.kinDrawerClose();
    this.drawerRef?.close(result === '' ? undefined : result);
  }
}

@Component({
  selector: 'kin-drawer-header',
  imports: [ButtonComponent, IconComponent, KinDrawerCloseDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-drawer__header' },
  template: `
    <div class="kin-drawer__title"><ng-content /></div>
    @if (showCloseIcon()) {
      <button type="button" kinButton variant="icon" color="neutral" kinDrawerClose aria-label="Close">
        <kin-icon>close</kin-icon>
      </button>
    }
  `,
})
export class KinDrawerHeaderComponent {
  /** Show a Close button at the end of the header. */
  readonly showCloseIcon = input(false);
}

/** The part that scrolls when it is taller than the drawer. */
@Component({
  selector: 'kin-drawer-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-drawer__content' },
  template: '<ng-content />',
})
export class KinDrawerContentComponent {}

/** Buttons that stay at the bottom of the drawer. */
@Component({
  selector: 'kin-drawer-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-drawer__actions' },
  template: '<ng-content />',
})
export class KinDrawerActionsComponent {}
