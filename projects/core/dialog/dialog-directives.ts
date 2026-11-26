import { Directive, Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { KinDialogRef } from './dialog-ref';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';

@Directive({
  selector: '[kinDialogClose]',
  host: { '(click)': 'onClick()' },
})
export class KinDialogCloseDirective {
  readonly dialogResult = input<unknown>(undefined, { alias: 'kinDialogClose' });

  private readonly dialogRef = inject(KinDialogRef, { optional: true });

  onClick() {
    if (this.dialogRef) {
      this.dialogRef.close(this.dialogResult());
    }
  }
}

@Component({
  selector: 'kin-dialog-header, [kin-dialog-header], [kinDialogTitle]',
  imports: [IconComponent, CommonModule, KinDialogCloseDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-header'
  },
  template: `
    <div class="kin-dialog-header-title"><ng-content></ng-content></div>
    @if (showCloseIcon()) {
      <button class="kin-dialog-close-btn" kinButton variant="icon" color="neutral" kinDialogClose aria-label="Close dialog">
        <kin-icon>close</kin-icon>
      </button>
    }
  `
})
export class KinDialogHeaderComponent {
  readonly showCloseIcon = input(false);
}

@Component({
  selector: 'kin-dialog-content, [kin-dialog-content], [kinDialogContent]',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-content'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinDialogContentComponent { }

@Component({
  selector: 'kin-dialog-actions, [kin-dialog-actions], [kinDialogActions]',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'kin-dialog-actions'
  },
  template: `
    <ng-content></ng-content>
  `
})
export class KinDialogActionsComponent { }
