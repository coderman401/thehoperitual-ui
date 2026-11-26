import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  KinAccordionComponent,
  KinAccordionPanelComponent,
  KinAccordionTriggerComponent,
} from '@thehoperitual/ui/accordion';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { IconComponent } from '@thehoperitual/ui/icon';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import {
  CssToken,
  DocCssTokenTableComponent,
} from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KinAccordionComponent,
    KinAccordionTriggerComponent,
    KinAccordionPanelComponent,
    ButtonComponent,
    IconComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    DocPageComponent,
    ApiTableComponent,
    CodeBlockComponent,
    DocCssTokenTableComponent,
    ImportBlockComponent,
  ],
  templateUrl: './accordion-doc.html',
  styleUrl: './accordion-doc.scss',
})
export class AccordionDocComponent {
  protected readonly activeTab = signal('overview');
  protected readonly shippingExpanded = signal(true);
  protected readonly groupDisabled = signal(false);
  protected readonly variants = ['outlined', 'elevated'] as const;

  protected readonly singleCode = `<kin-accordion [multiExpandable]="false">
  <h3>
    <button kin-accordion-trigger [panel]="delivery">Delivery options</button>
  </h3>
  <kin-accordion-panel #delivery="ngAccordionPanel">
    <p>Standard and express delivery are available at checkout.</p>
  </kin-accordion-panel>

  <h3>
    <button kin-accordion-trigger [panel]="returns">Returns</button>
  </h3>
  <kin-accordion-panel #returns="ngAccordionPanel">
    <p>Start a return from your order history within 30 days of delivery.</p>
  </kin-accordion-panel>
</kin-accordion>`;

  protected readonly multipleCode = `<!-- shippingExpanded = signal(true) -->
<kin-accordion wrap>
  <h3>
    <button kin-accordion-trigger [panel]="shipping"
      id="shipping-trigger" [(expanded)]="shippingExpanded">
      Shipping address
    </button>
  </h3>
  <kin-accordion-panel #shipping="ngAccordionPanel" id="shipping-panel">
    <p>Update your shipping address before your order ships.</p>
  </kin-accordion-panel>

  <h3>
    <button kin-accordion-trigger [panel]="billing">Billing address</button>
  </h3>
  <kin-accordion-panel #billing="ngAccordionPanel">
    <p>Use the address associated with your payment method.</p>
  </kin-accordion-panel>
</kin-accordion>`;

  protected readonly disabledCode = `<!-- groupDisabled = signal(false) -->
<button kinButton variant="outlined" (click)="groupDisabled.set(!groupDisabled())">
  {{ groupDisabled() ? 'Enable group' : 'Disable group' }}
</button>

<kin-accordion [disabled]="groupDisabled()" [softDisabled]="false">
  <h3>
    <button kin-accordion-trigger [panel]="receipts">Receipts</button>
  </h3>
  <kin-accordion-panel #receipts="ngAccordionPanel">
    <p>Find receipts in your order history.</p>
  </kin-accordion-panel>

  <h3>
    <button kin-accordion-trigger [panel]="invoices" disabled>Invoices</button>
  </h3>
  <kin-accordion-panel #invoices="ngAccordionPanel">
    <p>Invoices are available for business accounts.</p>
  </kin-accordion-panel>
</kin-accordion>`;

  protected readonly variantsCode = `<!-- Set variant to "outlined" or "elevated". -->
<kin-accordion variant="elevated">
  <h3>
    <button kin-accordion-trigger [panel]="tracking">Order tracking</button>
  </h3>
  <kin-accordion-panel #tracking="ngAccordionPanel">
    <p>Find the tracking link in your shipping confirmation.</p>
  </kin-accordion-panel>
</kin-accordion>`;

  protected readonly headerCode = `<ng-template #trackingHeader let-expanded="expanded">
  <span class="tracking-header">
    <kin-icon>local_shipping</kin-icon>
    <span>
      <strong>Track your delivery</strong>
      <span class="tracking-hint" aria-hidden="true">
        {{ expanded ? 'Hide tracking details' : 'Show tracking details' }}
      </span>
    </span>
  </span>
</ng-template>

<kin-accordion class="tracking-accordion" variant="outlined">
  <h3>
    <button kin-accordion-trigger [panel]="tracking" [headerTemplate]="trackingHeader"></button>
  </h3>
  <kin-accordion-panel #tracking="ngAccordionPanel">
    <p>Find the tracking link in your shipping confirmation.</p>
  </kin-accordion-panel>
</kin-accordion>`;

  protected readonly stylingCode = `.tracking-accordion {
  --kin-card-background: var(--kin-color-surface-container-low);
  --kin-card-background-hover: var(--kin-color-surface-container-high);
}

.tracking-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.tracking-hint {
  display: block;
  color: var(--kin-color-on-surface-variant);
  font-size: var(--font-size-xs);
}`;

  protected readonly stylingTokens: CssToken[] = [
    { name: '--kin-card-background', description: 'Accordion surface color.' },
    { name: '--kin-card-background-hover', description: 'Trigger background on hover.' },
    { name: '--kin-color-surface-muted', description: 'Disabled trigger background.' },
    { name: '--kin-card-color', description: 'Enabled trigger text color.' },
    { name: '--kin-card-border-radius', description: 'Outer corner and focus ring radius.' },
    { name: '--kin-card-border-color', description: 'Outer border color.' },
    { name: '--kin-card-border-width', description: 'Outer border width in the outlined variant.' },
    { name: '--kin-edge', description: 'Bottom border width in the elevated variant.' },
    { name: '--kin-color-outline-variant', description: 'Divider color between panels.' },
    {
      name: '--kin-color-on-surface-variant',
      description: 'Panel and disabled trigger text color.',
    },
    { name: '--kin-color-primary-ring', description: 'Keyboard focus ring color.' },
  ];

  protected readonly groupApi: ApiProperty[] = [
    {
      name: 'variant',
      type: "'outlined' | 'elevated'",
      default: "'outlined'",
      description: 'Applies the matching Card surface. Elevated uses a thicker bottom edge.',
    },
    {
      name: 'multiExpandable',
      type: 'boolean',
      default: 'true',
      description:
        'Allows multiple panels to stay open. Set to false to close the previous panel when opening another.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all triggers in the group.',
    },
    {
      name: 'softDisabled',
      type: 'boolean',
      default: 'true',
      description: 'Keeps disabled triggers keyboard-focusable. Set to false to skip them.',
    },
    {
      name: 'wrap',
      type: 'boolean',
      default: 'false',
      description: 'Wraps arrow-key navigation at either end of the group.',
    },
  ];

  protected readonly triggerApi: ApiProperty[] = [
    {
      name: 'headerTemplate',
      type: 'TemplateRef<AccordionHeaderContext>',
      default: 'undefined',
      description: 'Renders custom content inside the trigger and exposes the expanded state.',
    },
    {
      name: 'panel',
      type: 'AccordionPanel',
      default: 'Required',
      description: 'The associated panel reference, exported as ngAccordionPanel.',
    },
    {
      name: 'expanded',
      type: 'boolean',
      default: 'false',
      description: 'Sets the open state. Supports two-way binding with [(expanded)].',
    },
    {
      name: 'expandedChange',
      type: 'boolean',
      default: '—',
      description: 'Emits the new state when accordion interaction opens or closes the panel.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Prevents the trigger from opening or closing its panel.',
    },
    {
      name: 'id',
      type: 'string',
      default: 'Generated',
      description: 'Overrides the unique ID used to label the panel.',
    },
  ];

  protected readonly panelApi: ApiProperty[] = [
    {
      name: 'id',
      type: 'string',
      default: 'Generated',
      description: 'Overrides the unique ID referenced by the trigger.',
    },
  ];
}
