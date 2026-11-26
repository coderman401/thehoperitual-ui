import { Directive, Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { KinBottomSheetRef } from './bottomsheet-ref';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';

@Directive({
  selector: '[kinBottomSheetClose]',
  host: { '(click)': 'onClick()' },
})
export class KinBottomSheetCloseDirective {
  readonly bottomSheetResult = input<unknown>(undefined, { alias: 'kinBottomSheetClose' });

  private readonly bottomSheetRef = inject(KinBottomSheetRef, { optional: true });

  onClick() {
    if (this.bottomSheetRef) {
      this.bottomSheetRef.close(this.bottomSheetResult());
    }
  }
}

@Component({
  selector: 'kin-bottomsheet-header, [kin-bottomsheet-header], [kinBottomSheetTitle]',
  imports: [IconComponent, CommonModule, KinBottomSheetCloseDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-header'
  },
  template: `
    <div class="kin-bottomsheet-header-title"><ng-content></ng-content></div>
    @if (showCloseIcon()) {
      <button class="kin-bottomsheet-close-btn" kinButton variant="icon" color="neutral" kinBottomSheetClose aria-label="Close bottom sheet">
        <kin-icon>close</kin-icon>
      </button>
    }
  `
})
export class KinBottomSheetHeaderComponent {
  readonly showCloseIcon = input(false);
}

@Component({
  selector: 'kin-bottomsheet-drag-handle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-drag-handle'
  },
  template: ``
})
export class KinBottomSheetDragHandleComponent { }

@Component({
  selector: 'kin-bottomsheet-content, [kin-bottomsheet-content], [kinBottomSheetContent]',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-content'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinBottomSheetContentComponent { }

@Component({
  selector: 'kin-bottomsheet-actions, [kin-bottomsheet-actions], [kinBottomSheetActions]',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-bottomsheet-actions'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinBottomSheetActionsComponent { }
