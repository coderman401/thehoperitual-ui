import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, ElementRef, TemplateRef, ViewEncapsulation,
  afterNextRender, input, output, viewChild,
} from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'kin-select-panel',
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './select-panel.component.scss',
  templateUrl: './select-panel.component.html',
  host: { '[class.kin-select-panel-host--full]': 'fullWidth()' },
})
export class KinSelectPanelComponent {
  readonly templateRef = input.required<TemplateRef<unknown>>();
  readonly searchable = input(false);
  readonly fullWidth = input(false);
  readonly listboxId = input.required<string>();
  readonly labelledBy = input<string | null>(null);
  readonly label = input('');
  readonly multi = input(false);
  readonly activeId = input<string | null>(null);

  readonly searchChange = output<string>();
  readonly keyPressed = output<KeyboardEvent>();
  private readonly search = viewChild<ElementRef<HTMLInputElement>>('search');

  constructor() {
    afterNextRender(() => this.search()?.nativeElement.focus());
  }

  protected onSearch(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }
}
