import { Component, ChangeDetectionStrategy, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'kin-select-option-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 
    class: 'kin-select-option-group',
    '[attr.role]': '"group"',
    '[attr.aria-label]': 'label()'
  },
  template: `
    <div class="kin-select-option-group__label">{{ label() }}</div>
    <div class="kin-select-option-group__content">
      <ng-content select="kin-select-option"></ng-content>
    </div>
  `,
  styleUrl: './select-option-group.scss',
})
export class KinSelectOptionGroupComponent {
  readonly label = input.required<string>();
  readonly disabled = input<boolean>(false);
}
