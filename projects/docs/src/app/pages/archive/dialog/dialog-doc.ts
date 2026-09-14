import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinDialogComponent, KinDialogHeaderComponent, KinDialogContentComponent, KinDialogActionsComponent,
} from '@kinetic-ui/core/archive/dialog';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../../shared/code-block/code-block';
import { DocPageComponent } from '../../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    KinDialogComponent,
    KinDialogHeaderComponent,
    KinDialogContentComponent,
    KinDialogActionsComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent
  ],
  templateUrl: './dialog-doc.html',
  styleUrls: ['./dialog-doc.scss'],
})
export class DialogDocComponent {
  activeTab = signal('overview');

  // Dialog states
  isBasicOpen = signal(false);
  isSmallOpen = signal(false);
  isMediumOpen = signal(false);
  isLargeOpen = signal(false);
  isFullscreenOpen = signal(false);
  isPopoverOpen = signal(false);
  isPreventCloseOpen = signal(false);
  isNonModalOpen = signal(false);
  isPosOpen = signal(false);
  isCustomOpen = signal(false);
  dialogPosition = signal<'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'>('top');

    api: ApiProperty[] = [
    {
      name: 'position',
      type: "'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
      default: "'center'",
      description: "Controls the position of the dialog on the screen.",
    },
    {
      name: 'customClass',
      type: 'string',
      default: "''",
      description: "Custom CSS class to apply to the dialog element.",
    },
    {
      name: 'backdropClass',
      type: 'string',
      default: "''",
      description: "Custom CSS class to target the backdrop (via .class::backdrop).",
    },
    {
      name: 'mode',
      type: "'modal' | 'dialog' | 'popover'",
      default: "'modal'",
      description: "Whether the dialog should be a modal (blocks interaction & shows backdrop) or a non-modal dialog.",
    },
    {
      name: 'open',
      type: 'ModelSignal<boolean>',
      default: 'false',
      description: 'Two-way bound signal controlling the visibility of the dialog.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'fullscreen'",
      default: "'md'",
      description: 'Controls the width and responsive behavior of the dialog.',
    },
    {
      name: 'disableClose',
      type: 'boolean',
      default: 'false',
      description: 'Prevents the dialog from closing when pressing ESC or clicking the backdrop.',
    },
    {
      name: 'ariaLabelledBy',
      type: 'string',
      default: 'undefined',
      description: 'ID of the element that labels the dialog.',
    },
    {
      name: 'ariaLabel',
      type: 'string',
      default: 'undefined',
      description: 'Accessible label for the dialog.',
    },
    {
      name: 'closed',
      type: 'EventEmitter<void>',
      default: '-',
      description: 'Emitted when the dialog is closed.',
    },
  ];

  basicCode = `<!-- Button to open dialog -->
<button kin-button (click)="isOpen.set(true)">Open Basic Dialog</button>

<!-- Declarative Dialog -->
<kin-dialog [(open)]="isOpen">
  <kin-dialog-header>Action Required</kin-dialog-header>

  <kin-dialog-content>
    <p>This is a native dialog built without CDK. It uses modern CSS for animations and native focus management.</p>
  </kin-dialog-content>

  <kin-dialog-actions>
    <button kin-button variant="outlined" (click)="isOpen.set(false)">Cancel</button>
    <button kin-button (click)="isOpen.set(false)">Confirm</button>
  </kin-dialog-actions>
</kin-dialog>`;

  sizesCode = `<kin-dialog size="sm" [(open)]="isSmallOpen">
  <kin-dialog-header>Small Dialog</kin-dialog-header>
  <kin-dialog-content>Content for small dialog.</kin-dialog-content>
</kin-dialog>

<kin-dialog size="md" [(open)]="isMediumOpen">
  <kin-dialog-header>Medium Dialog</kin-dialog-header>
  <kin-dialog-content>Content for medium dialog.</kin-dialog-content>
</kin-dialog>

<kin-dialog size="lg" [(open)]="isLargeOpen">
  <kin-dialog-header>Large Dialog</kin-dialog-header>
  <kin-dialog-content>Content for large dialog.</kin-dialog-content>
</kin-dialog>

<kin-dialog size="fullscreen" [(open)]="isFullscreenOpen">
  <kin-dialog-header>Fullscreen Dialog</kin-dialog-header>
  <kin-dialog-content>Content for fullscreen dialog.</kin-dialog-content>
</kin-dialog>`;


  positionCode = `<kin-dialog [position]="dialogPosition()" [(open)]="isPosOpen">
  <kin-dialog-header>Positioned Dialog</kin-dialog-header>
  <kin-dialog-content>
    <p>This dialog appears at the <strong>{{ dialogPosition() }}</strong>.</p>
  </kin-dialog-content>
</kin-dialog>`;

  popoverCode = `<kin-dialog mode="popover" position="top-right" [(open)]="isPopoverOpen">
  <kin-dialog-header>User Settings</kin-dialog-header>
  <kin-dialog-content>
    <p>This is a popover! It doesn't have a modal backdrop, allowing you to interact with the background.</p>
    <p>It uses the native HTML5 Popover API and light dismisses automatically.</p>
  </kin-dialog-content>
</kin-dialog>`;

  customClassCode = `<!-- In your component's SCSS file -->
/*
.my-custom-dialog {
  background: color-mix(in srgb, var(--kin-color-primary) 10%, var(--kin-color-surface)) !important;
  color: var(--kin-color-primary) !important;
  border: 1px solid var(--kin-color-primary) !important;
  border-radius: 24px !important;
  box-shadow: 0 10px 40px -10px color-mix(in srgb, var(--kin-color-primary) 30%, transparent) !important;
}
.my-custom-backdrop {
  background-color: color-mix(in srgb, var(--kin-color-primary) 20%, transparent) !important;
  backdrop-filter: blur(8px) !important;
}
*/

<!-- In your template -->
<kin-dialog [(open)]="isCustomOpen" customClass="my-custom-dialog" backdropClass="my-custom-backdrop">
  <kin-dialog-header>Radically Custom Dialog</kin-dialog-header>
  <kin-dialog-content>
    This dialog uses standard CSS classes to completely override its visual appearance and the backdrop, without needing any weird ::backdrop pseudo-selectors!
  </kin-dialog-content>
  <kin-dialog-actions>
    <button kin-button variant="filled" color="primary" (click)="isCustomOpen.set(false)">Awesome</button>
  </kin-dialog-actions>
</kin-dialog>`;





  nonModalCode = `<kin-dialog mode="dialog" [(open)]="isNonModalOpen">
  <kin-dialog-header>Non-Modal Dialog</kin-dialog-header>
  <kin-dialog-content>
    <p>This is a non-modal dialog. You can still interact with the page behind it, and there is no backdrop.</p>
  </kin-dialog-content>
  <kin-dialog-actions>
    <button kin-button (click)="isNonModalOpen.set(false)">Close</button>
  </kin-dialog-actions>
</kin-dialog>`;

  preventCloseCode = `<kin-dialog [(open)]="isStrictOpen" [disableClose]="true">
  <kin-dialog-header>Strict Action</kin-dialog-header>

  <kin-dialog-content>
    <p>You must click a button below to close this dialog. Clicking the backdrop or pressing ESC will not work.</p>
  </kin-dialog-content>

  <kin-dialog-actions>
    <button kin-button color="danger" (click)="isStrictOpen.set(false)">I Agree</button>
  </kin-dialog-actions>
</kin-dialog>`;
}
