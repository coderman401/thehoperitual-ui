import { 
  Component, 
  ChangeDetectionStrategy, 
  input, 
  signal, 
  ViewEncapsulation, 
  output,
  ElementRef,
  inject,
  TemplateRef
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { KinFocusTrapDirective } from '@kinetic-ui/core/primitives';
import { IconComponent } from '@kinetic-ui/core/icon';

@Component({
  selector: 'kin-select-panel',
  imports: [IconComponent, NgClass, NgTemplateOutlet, KinFocusTrapDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./select-panel.component.scss'],
  templateUrl: './select-panel.component.html',
  host: { '[class.kin-select-panel-host--full]': 'fullWidth()' },
})
export class KinSelectPanelComponent {
  private elementRef = inject(ElementRef);

  templateRef = input.required<TemplateRef<unknown>>();
  position = input<'top' | 'bottom' | 'left' | 'right'>('bottom');
  searchable = input<boolean>(false);
  fullWidth = input<boolean>(false);
  
  searchQuery = signal<string>('');
  isVisible = signal(false);

  searchChange = output<string>();
  close = output<void>();

  startEnterAnimation() {
    // using setTimeout to ensure CSS transitions apply after rendering
    setTimeout(() => {
      this.isVisible.set(true);
      
      // Focus search input if searchable
      if (this.searchable()) {
        setTimeout(() => {
          const searchInput = this.elementRef.nativeElement.querySelector('.kin-select-panel__search-input');
          if (searchInput) {
            searchInput.focus();
          }
        }, 50);
      } else {
        // Otherwise focus the panel so keyboard events work
        this.elementRef.nativeElement.querySelector('.kin-select-panel').focus();
      }
    }, 10);
  }

  startExitAnimation() {
    this.isVisible.set(false);
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.searchChange.emit(value);
  }
}
