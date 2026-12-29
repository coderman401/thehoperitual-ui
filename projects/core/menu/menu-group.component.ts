import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

let nextId = 0;

/** Labels a set of related items inside a `kin-menu`. */
@Component({
  selector: 'kin-menu-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'kin-menu-group',
    role: 'group',
    '[attr.aria-labelledby]': 'labelId',
  },
  template: `
    <span class="kin-menu-group__label" role="presentation" [id]="labelId">{{ label() }}</span>
    <ng-content />
  `,
})
export class MenuGroupComponent {
  readonly label = input.required<string>();
  protected readonly labelId = `kin-menu-group-${nextId++}`;
}
