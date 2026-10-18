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
  styles: [`
    .kin-select-option-group {
      display: block;
    }
    .kin-select-option-group__label {
      padding: var(--space-2) var(--space-4);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-bold);
      color: var(--kin-color-on-surface-variant);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `]
})
export class KinSelectOptionGroupComponent {
  readonly label = input.required<string>();
  readonly disabled = input<boolean>(false);
}
