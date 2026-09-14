import { Directive, Component, ChangeDetectionStrategy, HostListener, Input, Optional } from '@angular/core';
import { KinDialogRef } from './dialog-ref';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Directive({
  selector: '[kinDialogClose]',
  standalone: true
})
export class KinDialogCloseDirective {
  @Input('kinDialogClose') dialogResult: any;

  constructor(@Optional() private dialogRef: KinDialogRef) {}

  @HostListener('click')
  onClick() {
    if (this.dialogRef) {
      this.dialogRef.close(this.dialogResult);
    }
  }
}

@Component({
  selector: 'kin-dialog-header, [kin-dialog-header], [kinDialogTitle]',
  standalone: true,
  imports: [CommonModule, KinDialogCloseDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-header'
  },
  template: `
    <div class="kin-dialog-header-title"><ng-content></ng-content></div>
    @if (showCloseIcon) {
      <button class="kin-dialog-close-btn" kinButton variant="icon" color="neutral" kinDialogClose aria-label="Close dialog">
        <span class="material-symbols-rounded">close</span>
      </button>
    }
  `
})
export class KinDialogHeaderComponent {
  @Input() showCloseIcon = false;
}

@Component({
  selector: 'kin-dialog-content, [kin-dialog-content], [kinDialogContent]',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-content'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinDialogContentComponent {}

@Component({
  selector: 'kin-dialog-actions, [kin-dialog-actions], [kinDialogActions]',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-actions'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinDialogActionsComponent {}
