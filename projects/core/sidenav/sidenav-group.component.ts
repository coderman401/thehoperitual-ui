import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

let nextId = 0;

/** Labels a set of related items inside a `kin-sidenav`. */
@Component({
  selector: 'kin-sidenav-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'kin-sidenav-group',
    role: 'group',
    '[attr.aria-labelledby]': 'labelId',
  },
  template: `
    <span class="kin-sidenav-group__label"><span [id]="labelId">{{ label() }}</span></span>
    <ng-content />
  `,
})
export class SidenavGroupComponent {
  readonly label = input.required<string>();
  protected readonly labelId = `kin-sidenav-group-${nextId++}`;
}
