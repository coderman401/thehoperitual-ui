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
  /** True while keyboard navigation is in use; the active option then shows a focus ring. */
  readonly keyboard = input(false);

  readonly searchChange = output<string>();
  readonly keyPressed = output<KeyboardEvent>();
  readonly pointerMoved = output<void>();
  private readonly search = viewChild<ElementRef<HTMLInputElement>>('search');

  constructor() {
    afterNextRender(() => this.search()?.nativeElement.focus());
  }

  protected onPointerMove(event: PointerEvent): void {
    // Opening the panel under a resting pointer can fire a move with no distance; ignore it.
    if (event.movementX || event.movementY) this.pointerMoved.emit();
  }

  protected onSearch(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }
}
