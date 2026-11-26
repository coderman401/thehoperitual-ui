import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { KinAlert } from '@thehoperitual/ui/alert';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent,
    KinAlert, ButtonComponent
  ],
  templateUrl: './alert-doc.html',
})
export class AlertDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-alert-border-radius',  fallback: 'var(--radius-base)',                    description: 'Border radius of the alert.' },
    { name: '--kin-alert-padding',        fallback: 'var(--space-3) var(--space-4)',        description: 'Padding inside the alert.' },
    { name: '--kin-alert-font-size',      fallback: 'var(--font-size-sm)',                  description: 'Font size of the alert text.' },
    { name: '--kin-alert-font-weight',    fallback: 'var(--font-weight-regular)',            description: 'Font weight of the alert text.' },
    { name: '--kin-alert-gap',            fallback: 'var(--space-3)',                       description: 'Gap between icon and text.' },
    { name: '--kin-alert-border-width',   fallback: 'var(--kin-hairline)',                                  description: 'Border width of the alert.' },
    { name: '--kin-alert-background',     fallback: 'var(--kin-color-surface-container)',   description: 'Background color of the alert.' },
    { name: '--kin-alert-color',          fallback: 'var(--kin-color-on-surface-container)',description: 'Text color of the alert.' },
    { name: '--kin-alert-border-color',   fallback: 'var(--kin-color-outline-variant)',                          description: 'Border color of the alert.' },
    { name: '--kin-alert-icon-color',     fallback: 'var(--kin-color-on-surface-container)',description: 'Icon color inside the alert.' },
  ];

  componentInputs: ApiProperty[] = [
    {
      name: 'title',
      type: 'string',
      default: "undefined",
      description: 'Optional title for the alert.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'contrast'",
      default: "'neutral'",
      description: 'The semantic color variant of the alert.',
    },
    {
      name: 'dismissible',
      type: 'boolean',
      default: 'false',
      description: 'Whether the alert shows a close button.',
    },
    {
      name: 'closeIcon',
      type: 'boolean',
      default: 'true',
      description: 'Whether to show the default close icon when dismissible is true.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '0',
      description: 'Auto-dismiss duration in milliseconds. 0 means infinite.',
    },
  ];

  componentOutputs: ApiProperty[] = [
    {
      name: 'dismissed',
      type: 'EventEmitter<void>',
      default: '-',
      description: 'Emitted when the alert is dismissed.',
    }
  ];

  variantsCode = `<kin-alert color="primary" title="Primary">This is a primary alert.</kin-alert>
<kin-alert color="secondary" title="Secondary">This is a secondary alert.</kin-alert>
<kin-alert color="success" title="Success">Your changes have been saved successfully.</kin-alert>
<kin-alert color="info" title="Information">Here is some useful information for you.</kin-alert>
<kin-alert color="warning" title="Warning">Please be careful before proceeding.</kin-alert>
<kin-alert color="danger" title="Error">An unexpected error has occurred!</kin-alert>
<kin-alert color="neutral">This is a neutral message (no title).</kin-alert>
<kin-alert color="contrast" title="Offline" icon="wifi_off">You are currently offline.</kin-alert>`;

  dismissibleCode = `<kin-alert color="success" title="Dismissible" [dismissible]="true" (dismissed)="onDismiss()">
  This alert can be closed by the user.
</kin-alert>`;

  showDynamicAlert = signal(false);

  dynamicCode = `@if (showAlert()) {
  <kin-alert color="primary" title="Dynamic Alert" [dismissible]="true" (dismissed)="showAlert.set(false)">
    This alert fades in and out when it is shown or dismissed.
  </kin-alert>
}

<button kin-button variant="outlined" (click)="showAlert.set(true)" [disabled]="showAlert()">Show Alert</button>`;

  stylingCode = `/* Custom alert styling */
.my-alert {
  --kin-alert-border-radius:  var(--radius-md);
  --kin-alert-background:     #f0fdf4;
  --kin-alert-border-color:   #22c55e;
  --kin-alert-color:          #15803d;
}`;
}
