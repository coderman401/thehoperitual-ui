import { Component, computed, input, model, output, ViewEncapsulation } from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';

export type ChipColor = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger';
export type ChipSize = 'sm' | 'md';
@Component({
  imports: [IconComponent],
  selector: 'kin-chip',
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    '[attr.tabindex]': 'selectable() ? 0 : null',
    '[attr.role]': 'selectable() ? "checkbox" : "status"',
    '[attr.aria-checked]': 'selectable() ? selected() : null',
    '(click)': 'onChipClick()',
    '(keydown.space)': '$event.preventDefault(); onChipClick()',
    '(keydown.enter)': 'onChipClick()',
  },
})
export class ChipComponent {
  readonly color = input<ChipColor>('neutral');
  readonly selectable = input<boolean>(false);
  readonly removable = input<boolean>(false);
  readonly rounded = input<boolean>(true);
  readonly size = input<ChipSize>('md');

  readonly removeIcon = input<string>('close'); // material symbols rounded
  readonly checkIcon = input<string>('check'); // material symbols rounded

  // Two-way: [(selected)]="isActive"
  readonly selected = model<boolean>(false);

  readonly removed = output<void>();
  readonly chipSelection = output<boolean>();

  readonly hostClasses = computed(() =>
    [
      'kin-chip',
      `kin-chip--${this.color()}`,
      `kin-chip--${this.size()}`,
      this.selected() ? 'kin-chip--selected' : '',
      this.selectable() ? 'kin-chip--selectable' : '',
      this.rounded() ? 'kin-chip--rounded' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  onChipClick(): void {
    if (this.selectable()) {
      this.selected.set(!this.selected());
      this.chipSelection.emit(this.selected());
    }
  }

  onRemove(event: MouseEvent): void {
    event.stopPropagation();
    this.removed.emit();
  }
}
