import {
  Component,
  ChangeDetectionStrategy,
  signal,
  Inject,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  KinDialog,
  KinDialogRef,
  KIN_DIALOG_DATA,
  KinDialogConfig,
  KinDialogHeaderComponent,
  KinDialogContentComponent,
  KinDialogActionsComponent,
  KinDialogCloseDirective,
} from '@kinetic-ui/core/dialog';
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
import {
  CssToken,
  DocCssTokenTableComponent,
} from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'demo-dialog-basic',
  imports: [
    CommonModule,
    ButtonComponent,
    KinDialogHeaderComponent,
    KinDialogContentComponent,
    KinDialogActionsComponent,
    KinDialogCloseDirective,
  ],
  template: `
    <kin-dialog-header [showCloseIcon]="true">Welcome to Kinetic</kin-dialog-header>
    <kin-dialog-content>
      <p>
        Hello <strong>{{ data.name }}</strong
        >! This is a dialog opened via the KinDialog service.
      </p>
      <h2 mat-dialog-title>Install Angular</h2>
      <h3>Develop across all platforms</h3>
      <p>
        Learn one way to build applications with Angular and reuse your code and abilities to build
        apps for any deployment target. For web, mobile web, native mobile and native desktop.
      </p>
    </kin-dialog-content>
    <kin-dialog-actions>
      <button kin-button variant="outlined" [kinDialogClose]="false">Cancel</button>
      <button kin-button variant="filled" (click)="confirm()">Confirm</button>
    </kin-dialog-actions>
  `,
})
export class DemoDialogBasic {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: any,
  ) {}

  confirm() {
    this.dialogRef.close(true);
  }
}

@Component({
  selector: 'doc-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    DocCssTokenTableComponent,
  ],
  templateUrl: './dialog-doc.html',
  styleUrls: ['./dialog-doc.scss'],
})
export class DialogDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    {
      name: '--kin-dialog-border-radius',
      fallback: 'var(--radius-xl)',
      description: 'Border radius of the dialog panel.',
    },
    {
      name: '--kin-dialog-background',
      fallback: 'var(--kin-color-surface)',
      description: 'Background color of the dialog.',
    },
    {
      name: '--kin-dialog-color',
      fallback: 'var(--kin-color-on-surface)',
      description: 'Default text color inside the dialog.',
    },
    {
      name: '--kin-dialog-shadow',
      fallback: 'var(--shadow-xl)',
      description: 'Box shadow of the dialog panel.',
    },
    {
      name: '--kin-dialog-padding',
      fallback: 'var(--space-6)',
      description: 'Padding of dialog header and content sections.',
    },
    {
      name: '--kin-dialog-enter-duration',
      fallback: 'var(--duration-base)',
      description: 'Duration of the open animation.',
    },
    {
      name: '--kin-dialog-exit-duration',
      fallback: 'var(--duration-base)',
      description: 'Duration of the close animation.',
    },
  ];
  lastResult = signal<string | null>(null);

  constructor(private dialog: KinDialog) {}

  openBasic() {
    const ref = this.dialog.open(DemoDialogBasic, {
      data: { name: 'User' },
    });

    ref.afterClosed().subscribe((result) => {
      this.lastResult.set(result === undefined ? 'Dismissed' : result.toString());
    });
  }

  openSize(size: 'sm' | 'md' | 'lg' | 'fullscreen') {
    this.dialog.open(DemoDialogBasic, {
      size,
      data: { name: `${size} Size` },
    });
  }

  openCustomHeight() {
    this.dialog.open(DemoDialogBasic, {
      customHeight: '400px',
      data: { name: 'Custom Height (400px)' },
    });
  }

  openCustomWidth() {
    this.dialog.open(DemoDialogBasic, {
      customWidth: '900px',
      data: { name: 'Custom Width (900px)' },
    });
  }

  openConfig(config: KinDialogConfig) {
    this.dialog.open(DemoDialogBasic, {
      ...config,
      data: { name: 'Configured' },
    });
  }

  api: ApiProperty[] = [
    {
      name: 'data',
      type: 'any',
      default: 'null',
      description: 'Data to inject into the modal component.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'fullscreen'",
      default: "'md'",
      description: 'Predefined size variants.',
    },
    {
      name: 'customWidth',
      type: 'string',
      default: 'null',
      description: 'Overrides the size variant to set a custom width.',
    },
    {
      name: 'disableClose',
      type: 'boolean',
      default: 'false',
      description: 'Prevents closing on backdrop click or ESC.',
    },
    {
      name: 'closeOnEsc',
      type: 'boolean',
      default: 'true',
      description: 'Whether the modal should close via ESC.',
    },
    {
      name: 'showCloseIcon',
      type: 'boolean',
      default: 'false',
      description: 'Option in kin-dialog-header to show an X icon.',
    },
    {
      name: 'backdropClass',
      type: 'string',
      default: "''",
      description: 'Custom CSS class for the backdrop.',
    },
    {
      name: 'panelClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the overlay pane.',
    },
    {
      name: 'hostClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the host component root.',
    },
    {
      name: 'enterAnimationDuration',
      type: 'number',
      default: '200',
      description: 'Duration in ms for the enter animation.',
    },
    {
      name: 'exitAnimationDuration',
      type: 'number',
      default: '200',
      description: 'Duration in ms for the exit animation.',
    },
    {
      name: 'hasBackdrop',
      type: 'boolean',
      default: 'true',
      description: 'Whether to show the backdrop.',
    },
    {
      name: 'position',
      type: "'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
      default: "'center'",
      description: 'Position of the dialog.',
    },
  ];

  basicCode = `
import { KinDialog, KinDialogRef, KIN_DIALOG_DATA, KinDialogHeaderComponent, KinDialogContentComponent, KinDialogActionsComponent, KinDialogCloseDirective } from '@kinetic-ui/core/dialog';

@Component({
  template: \`
    <kin-dialog-header [showCloseIcon]="true">Title</kin-dialog-header>
    <kin-dialog-content>Hello {{ data.name }}!</kin-dialog-content>
    <kin-dialog-actions>
      <button kin-button [kinDialogClose]="false">Cancel</button>
      <button kin-button (click)="dialogRef.close(true)">Confirm</button>
    </kin-dialog-actions>
  \`
})
export class MyDialog {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: any
  ) {}
}

// In your calling component
constructor(private dialog: KinDialog) {}

open() {
  const ref = this.dialog.open(MyDialog, { data: { name: 'Angular' } });
  ref.afterClosed().subscribe(result => console.log(result));
}`;

  configCode = `
this.dialog.open(MyDialog, {
  disableClose: true,
  hasBackdrop: false,
  enterAnimationDuration: 500,
  position: 'top-right'
});
`;

  stylingCode = `/* Smaller border radius and faster animation */
.my-dialog-panel {
  --kin-dialog-border-radius:  var(--radius-md);
  --kin-dialog-enter-duration: 150ms;
}`;
}
