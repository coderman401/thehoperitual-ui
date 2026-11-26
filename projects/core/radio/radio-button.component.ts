import { Component, ChangeDetectionStrategy, input, computed, inject, ViewEncapsulation } from '@angular/core';
import { RadioGroupComponent } from './radio-group.component';

let nextUniqueId = 0;

@Component({
  selector: 'kin-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './radio-button.component.html',
  styleUrl: './radio.component.scss',
  host: {
    '[class]': 'hostClasses()',
  }
})
export class RadioButtonComponent {
  readonly group = inject(RadioGroupComponent, { optional: true });

  readonly value = input.required<unknown>();
  readonly label = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly inputId = input<string>(`kin-radio-${nextUniqueId++}`);
  readonly size = input<'sm' | 'md' | 'lg'>();
  readonly labelPosition = input<'before' | 'after'>();
  readonly checked = input<boolean>(false);

  readonly name = computed(() => this.group?.name() ?? this.inputId());
  readonly color = computed(() => this.group?.color() ?? 'primary');
  readonly computedSize = computed(() => this.size() ?? this.group?.size() ?? 'md');
  readonly computedLabelPosition = computed(() => this.labelPosition() ?? this.group?.labelPosition() ?? 'after');

  readonly isDisabled = computed(() => this.disabled() || (this.group?.isDisabled() ?? false));
  readonly isChecked = computed(() => this.group ? this.group.value() === this.value() : this.checked());

  readonly hostClasses = computed(() => [
    'kin-radio',
    `kin-radio--${this.color()}`,
    `kin-radio--${this.computedSize()}`,
    this.isChecked() ? 'kin-radio--checked' : '',
    this.isDisabled() ? 'kin-radio--disabled' : ''
  ].filter(Boolean).join(' '));

  onChange() {
    if (!this.isDisabled() && this.group) {
      this.group.select(this.value());
    }
  }

  onTouched() {
    if (this.group) {
      this.group.markTouched();
    }
  }
}
