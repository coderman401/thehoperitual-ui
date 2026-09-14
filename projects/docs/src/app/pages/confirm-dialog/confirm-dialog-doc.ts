import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KinDialog, KinConfirmDialogComponent } from '@kinetic-ui/core/dialog';
import { ButtonComponent } from '@kinetic-ui/core/button';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@kinetic-ui/core/tabs';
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

  constructor(private dialog: KinDialog) {}

  onDeleteConfirmed() {
    this.dialog
      .open(KinConfirmDialogComponent, {
        data: {
          title: 'Delete User',
          message: 'Are you sure you want to delete this user? This cannot be undone.',
          icon: 'delete',
          iconColor: 'danger',
          confirmButtonConfig: { text: 'Delete', color: 'danger', variant: 'filled' },
          cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text' },
        },
        size: 'sm',
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) console.log('Deleted!');
      });
  }

  onApprove() {
    this.dialog
      .open(KinConfirmDialogComponent, {
        data: {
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
        },
        size: 'sm',
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) console.log('Approved!');
      });
  }

  onCustom() {
    this.dialog.open(KinConfirmDialogComponent, {
      data: {
        title: 'Discard Changes?',
        message: 'You have unsaved changes. Discard them?',
        icon: 'info',
        iconColor: 'primary',
        confirmButtonConfig: { text: 'Discard', color: 'primary', variant: 'text' },
        cancelButtonConfig: { text: 'Keep Editing', color: 'primary', variant: 'outlined' },
      },

      size: 'sm',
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

  confirmCode = `
this.dialog.open(KinConfirmDialogComponent, {
  data: {
    title: 'Delete User',
    message: 'Are you sure you want to delete this user? This cannot be undone.',
    icon: 'delete',
    iconColor: 'danger',
    confirmButtonConfig: { text: 'Delete', color: 'danger', variant: 'filled' },
    cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text' }
  }
}).afterClosed().subscribe(result => {
  if (result) {
    // proceed with deletion
  }
});
`;

  successCode = `
this.dialog.open(KinConfirmDialogComponent, {
  data: {
    title: 'Approve Request',
    message: 'Are you sure you want to approve this request?',
    icon: 'check_circle',
    iconColor: 'success',
    confirmButtonConfig: { text: 'Approve', color: 'success', variant: 'filled', roundCorner: true },
    cancelButtonConfig: { text: 'Cancel', color: 'neutral', variant: 'text', roundCorner: true }
  }
});
`;

  customCode = `
this.dialog.open(KinConfirmDialogComponent, {
  data: {
    title: 'Discard Changes?',
    message: 'You have unsaved changes. Discard them?',
    icon: 'info',
    iconColor: 'primary',
    confirmButtonConfig: { text: 'Discard', color: 'primary', variant: 'text' },
    cancelButtonConfig: { text: 'Keep Editing', color: 'primary', variant: 'outlined' }
  }
});
`;
}
