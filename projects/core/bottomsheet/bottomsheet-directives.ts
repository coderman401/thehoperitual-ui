import { Directive, Component, ChangeDetectionStrategy, HostListener, Input, Optional } from '@angular/core';
import { KinBottomSheetRef } from './bottomsheet-ref';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Directive({
  selector: '[kinBottomSheetClose]',
  standalone: true
})
export class KinBottomSheetCloseDirective {
  @Input('kinBottomSheetClose') bottomSheetResult: any;

  constructor(@Optional() private bottomSheetRef: KinBottomSheetRef) {}

  @HostListener('click')
  onClick() {
    if (this.bottomSheetRef) {
      this.bottomSheetRef.close(this.bottomSheetResult);
    }
  }
}

@Component({
  selector: 'kin-bottomsheet-header, [kin-bottomsheet-header], [kinBottomSheetTitle]',
  standalone: true,
  imports: [CommonModule, KinBottomSheetCloseDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-header'
  },
  template: `
    <div class="kin-bottomsheet-header-title"><ng-content></ng-content></div>
    @if (showCloseIcon) {
      <button class="kin-bottomsheet-close-btn" kinButton variant="icon" color="neutral" kinBottomSheetClose aria-label="Close bottom sheet">
        <span class="material-symbols-rounded">close</span>
      </button>
    }
  `
})
export class KinBottomSheetHeaderComponent {
  @Input() showCloseIcon = false;
}

@Component({
  selector: 'kin-bottomsheet-drag-handle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-drag-handle'
  },
  template: ``
})
export class KinBottomSheetDragHandleComponent {}

@Component({
  selector: 'kin-bottomsheet-content, [kin-bottomsheet-content], [kinBottomSheetContent]',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-content'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinBottomSheetContentComponent {}

@Component({
  selector: 'kin-bottomsheet-actions, [kin-bottomsheet-actions], [kinBottomSheetActions]',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-actions'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinBottomSheetActionsComponent {}
