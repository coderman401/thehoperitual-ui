import { Directive, effect, inject } from '@angular/core';
import { MenuTrigger } from '@angular/aria/menu';

/** Opens a `kin-menu` from a button: `<button [kinMenuTriggerFor]="actions">`. */
@Directive({
  selector: 'button[kinMenuTriggerFor]',
  hostDirectives: [{ directive: MenuTrigger, inputs: ['menu: kinMenuTriggerFor', 'disabled'] }],
  host: {
    '[attr.disabled]': 'trigger.disabled() ? "" : null',
  },
})
export class MenuTriggerDirective {
  protected readonly trigger = inject<MenuTrigger<unknown>>(MenuTrigger);

  constructor() {
    // Aria links a menu to the last trigger created for it. Claiming it on open lets several share one menu.
    effect(() => {
      if (this.trigger.expanded()) this.trigger.menu()?.parent.set(this.trigger);
    });
  }
}
