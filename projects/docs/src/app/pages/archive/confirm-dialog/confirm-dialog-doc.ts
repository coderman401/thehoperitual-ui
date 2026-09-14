import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinConfirmDialogComponent } from '@kinetic-ui/core/archive/dialog';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../../shared/code-block/code-block';
import { DocPageComponent } from '../../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    KinConfirmDialogComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent
  ],
  templateUrl: './confirm-dialog-doc.html',
})
export class ConfirmDialogDocComponent {
  activeTab = signal('overview');

  isConfirmOpen = signal(false);
  isSuccessOpen = signal(false);
  isCustomOpen = signal(false);

  api: ApiProperty[] = [
    { name: 'open', type: 'ModelSignal<boolean>', default: 'false', description: 'Two-way bound signal controlling visibility.' },
    { name: 'title', type: 'string', default: "'Confirm Action'", description: 'Title of the confirmation dialog.' },
    { name: 'message', type: 'string', default: "''", description: 'Message to display inside the dialog.' },
    { name: 'icon', type: 'string', default: 'undefined', description: 'Material icon name to show next to title (e.g. "warning").' },
    { name: 'iconColor', type: 'string', default: "'warning'", description: 'Theme color variable suffix for the icon (e.g. "danger", "success").' },
    { name: 'confirmButtonConfig', type: 'ButtonConfig', default: "{ text: 'Confirm', variant: 'filled', color: 'danger' }", description: 'Configuration object for the confirm button.' },
    { name: 'cancelButtonConfig', type: 'ButtonConfig', default: "{ text: 'Cancel', variant: 'outlined', color: 'neutral' }", description: 'Configuration object for the cancel button.' },
    { name: 'disableClose', type: 'boolean', default: 'true', description: 'If true, prevents closing by clicking the backdrop or pressing ESC.' },
    { name: 'customClass', type: 'string', default: "''", description: 'Custom CSS class to apply to the dialog element.' },
    { name: 'backdropClass', type: 'string', default: "''", description: 'Custom CSS class to target the backdrop (via .class[open]::backdrop).' },
    { name: 'confirm', type: 'EventEmitter<void>', default: '-', description: 'Emitted when confirm button is clicked.' },
    { name: 'cancel', type: 'EventEmitter<void>', default: '-', description: 'Emitted when cancel button is clicked or dialog is dismissed.' },
  ];





  confirmCode = `<kin-confirm-dialog
  [(open)]="isConfirmOpen"
  title="Delete User"
  message="Are you sure you want to delete this user? This cannot be undone."
  icon="delete"
  iconColor="danger"
  [confirmButtonConfig]="{ text: 'Delete', color: 'danger', variant: 'filled' }"
  [cancelButtonConfig]="{ text: 'Cancel', color: 'neutral', variant: 'text' }"
  (confirm)="onDeleteConfirmed()">
</kin-confirm-dialog>`;

  successCode = `<kin-confirm-dialog
  [(open)]="isSuccessOpen"
  title="Approve Request"
  message="Are you sure you want to approve this request?"
  icon="check_circle"
  iconColor="success"
  [confirmButtonConfig]="{ text: 'Approve', color: 'success', variant: 'filled', roundCorner: true }"
  [cancelButtonConfig]="{ text: 'Cancel', color: 'neutral', variant: 'text', roundCorner: true }"
  (confirm)="onApprove()">
</kin-confirm-dialog>`;

  customCode = `<kin-confirm-dialog
  [(open)]="isCustomOpen"
  title="Discard Changes?"
  message="You have unsaved changes. Discard them?"
  icon="info"
  iconColor="primary"
  [confirmButtonConfig]="{ text: 'Discard', color: 'primary', variant: 'text' }"
  [cancelButtonConfig]="{ text: 'Keep Editing', color: 'primary', variant: 'outlined' }">
</kin-confirm-dialog>`;

  onDeleteConfirmed() {
    alert('User deleted!');
  }

  onApprove() {
    alert('Request approved!');
  }

}
