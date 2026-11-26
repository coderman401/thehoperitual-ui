import { Component, ChangeDetectionStrategy, input, signal, ViewEncapsulation, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CdkTrapFocus } from '@angular/cdk/a11y';

@Component({
  selector: 'kin-dropdown-panel',
  imports: [NgTemplateOutlet, CdkTrapFocus],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./dropdown-panel.component.scss'],
  templateUrl: './dropdown-panel.component.html'
})
export class KinDropdownPanelComponent {
  templateRef = input.required<TemplateRef<unknown>>();
  position = input<'top' | 'bottom' | 'left' | 'right'>('bottom');
  
  isVisible = signal(false);

  startEnterAnimation() {
    // using setTimeout to ensure CSS transitions apply after rendering
    setTimeout(() => {
      this.isVisible.set(true);
    }, 10);
  }

  startExitAnimation() {
    this.isVisible.set(false);
  }
}
