import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KinConfirmDialog } from '@thehoperitual/ui/confirm-dialog';
import { ButtonComponent } from '@thehoperitual/ui/button';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './confirm-dialog-doc.html',
})
export class ConfirmDialogDocComponent {
  activeTab = signal('overview');

  constructor(private confirmDialog: KinConfirmDialog) { }

  onDeleteConfirmed() {
    this.confirmDialog
      .openConfirm({
        title: 'Delete User',
        message: 'Are you sure you want to delete this user? This cannot be undone.',
        icon: 'delete',
        iconColor: 'danger',
        confirmButtonConfig: { text: 'Delete', color: 'danger', variant: 'filled' },
        cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text' },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) console.log('Deleted!');
      });
  }

  onApprove() {
    this.confirmDialog
      .openConfirm({
        title: 'Approve Request',
        message: 'Are you sure you want to approve this request?',
        icon: 'check_circle',
        iconColor: 'success',
        confirmButtonConfig: {
          text: 'Approve',
          color: 'success',
          variant: 'filled',
          roundCorner: true,
        },
        cancelButtonConfig: {
          text: 'Cancel',
          color: 'neutral',
          variant: 'text',
          roundCorner: true,
        },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) console.log('Approved!');
      });
  }

  onCustom() {
    this.confirmDialog.openConfirm({
      title: 'Discard Changes?',
      message: 'You have unsaved changes. Discard them?',
      icon: 'info',
      iconColor: 'primary',
      confirmButtonConfig: { text: 'Discard', color: 'primary', variant: 'text' },
      cancelButtonConfig: { text: 'Keep Editing', color: 'primary', variant: 'outlined' },
    });
  }

  api: ApiProperty[] = [
    { name: 'title', type: 'string', default: "''", description: 'Title of the confirm dialog.' },
    { name: 'message', type: 'string', default: "''", description: 'Main message text.' },
    {
      name: 'icon',
      type: 'string',
      default: "''",
      description: 'Material Symbols Rounded icon name.',
    },
    {
      name: 'iconColor',
      type: "'primary' | 'danger' | 'success' | 'warning' | 'neutral'",
      default: "'danger'",
      description: 'Color token to apply to the icon.',
    },
    {
      name: 'confirmButtonConfig',
      type: 'ButtonConfig',
      default: '...',
      description: 'Configuration for the confirm button.',
    },
    {
      name: 'cancelButtonConfig',
      type: 'ButtonConfig',
      default: '...',
      description: 'Configuration for the cancel button.',
    },
  ];

  buttonConfigApi: ApiProperty[] = [
    { name: 'variant', type: 'ButtonVariant', description: 'Button Variant like raised, flat, outline etc....' },
    { name: 'color', type: 'ButtonColor', description: 'Button Color like primary, secondary, danger etc....' },
    {
      name: 'size',
      type: 'ButtonSize',
      description: 'Button Size like sm, md, lg',
    },
    {
      name: 'roundCorner',
      type: "boolean",
      description: 'Makes button round from edges',
    },
    {
      name: 'text',
      type: 'string',

      description: 'Text to be displayed on the button',
    },
  ];

  confirmCode = `
this.confirmDialog.openConfirm({
    title: 'Delete User',
    message: 'Are you sure you want to delete this user? This cannot be undone.',
    icon: 'delete',
    iconColor: 'danger',
    confirmButtonConfig: { text: 'Delete', color: 'danger', variant: 'filled' },
    cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text' }
}).afterClosed().subscribe(result => {
  if (result) {
    // proceed with deletion
  }
});
`;

  successCode = `
this.confirmDialog.openConfirm({
    title: 'Approve Request',
    message: 'Are you sure you want to approve this request?',
    icon: 'check_circle',
    iconColor: 'success',
    confirmButtonConfig: { text: 'Approve', color: 'success', variant: 'filled', roundCorner: true },
    cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text', roundCorner: true }
});
`;

  customCode = `
this.confirmDialog.openConfirm({
    title: 'Discard Changes?',
    message: 'You have unsaved changes. Discard them?',
    icon: 'info',
    iconColor: 'primary',
    confirmButtonConfig: { text: 'Discard', color: 'primary', variant: 'text' },
    cancelButtonConfig: { text: 'Keep Editing', color: 'primary', variant: 'outlined' }
});
`;
}
