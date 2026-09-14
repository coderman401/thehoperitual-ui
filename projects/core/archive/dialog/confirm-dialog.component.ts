import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
  model,
} from '@angular/core';
import {
  KinDialogComponent,
  KinDialogHeaderComponent,
  KinDialogContentComponent,
  KinDialogActionsComponent,
} from './dialog.component';
import { ButtonColor, ButtonComponent, ButtonSize, ButtonVariant } from '@kinetic-ui/core/button';

export interface ButtonConfig {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  roundCorner?: boolean;
  text: string;
}

@Component({
  selector: 'kin-confirm-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    KinDialogComponent,
    KinDialogHeaderComponent,
    KinDialogContentComponent,
    KinDialogActionsComponent,
    ButtonComponent,
  ],
  host: { class: 'kin-confirm-dialog' },
  template: `
    <kin-dialog
      [(open)]="open"
      (closed)="onDialogClosed()"
      size="sm"
      [disableClose]="disableClose()"
      [customClass]="customClass()"
      [backdropClass]="backdropClass()"
    >
      <kin-dialog-header>
        <div style="display: flex; align-items: center; gap: 8px;">
          @if (icon()) {
            <span class="material-symbols-rounded" [style.color]="iconColor() ? 'var(--kin-color-' + iconColor() + ')' : 'var(--kin-color-warning)'">{{
              icon()
            }}</span>
          }
          {{ title() }}
        </div>
      </kin-dialog-header>

      <kin-dialog-content>
        <ng-content>
          @if (message()) {
            <p style="margin: 0;">{{ message() }}</p>
          }
        </ng-content>
      </kin-dialog-content>

      <kin-dialog-actions>
        <button
          kin-button
          [variant]="cancelButtonConfig().variant || 'outlined'"
          [color]="cancelButtonConfig().color || 'neutral'"
          [size]="cancelButtonConfig().size || 'md'"
          [roundCorner]="!!cancelButtonConfig().roundCorner"
          (click)="onCancel()"
        >
          {{ cancelButtonConfig().text }}
        </button>
        <button
          kin-button
          [variant]="confirmButtonConfig().variant || 'filled'"
          [color]="confirmButtonConfig().color || 'danger'"
          [size]="confirmButtonConfig().size || 'md'"
          [roundCorner]="!!confirmButtonConfig().roundCorner"
          (click)="onConfirm()"
        >
          {{ confirmButtonConfig().text }}
        </button>
      </kin-dialog-actions>
    </kin-dialog>
  `,
})
export class KinConfirmDialogComponent {
  readonly open = model<boolean>(false);

  readonly title = input<string>('Confirm Action');
  readonly message = input<string>('');
  readonly icon = input<string>(); // e.g., 'warning'
  readonly iconColor = input<string>(); // e.g., 'warning'
  readonly disableClose = input<boolean>(true);

  confirmButtonConfig = input<ButtonConfig>({
    text: 'Confirm',
    variant: 'filled',
    color: 'danger',
  });

  cancelButtonConfig = input<ButtonConfig>({
    text: 'Cancel',
    variant: 'outlined',
    color: 'neutral',
  });

  readonly customClass = input<string>('');
  readonly backdropClass = input<string>('');

  readonly confirm = output<void>();
  readonly cancel = output<void>();

  private wasActionClicked = false;

  onDialogClosed() {
    if (!this.wasActionClicked) {
      this.cancel.emit();
    }
    this.wasActionClicked = false; // Reset for next time
  }

  onConfirm() {
    this.wasActionClicked = true;
    this.confirm.emit();
    this.open.set(false);
  }

  onCancel() {
    this.wasActionClicked = true;
    this.cancel.emit();
    this.open.set(false);
  }
}
