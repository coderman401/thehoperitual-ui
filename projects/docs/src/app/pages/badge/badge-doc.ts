import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { BadgeComponent } from '@kinetic-ui/core/badge';
import { BadgeDirective } from '@kinetic-ui/core/badge';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    DocCssTokenTableComponent,
    BadgeComponent,
    BadgeDirective,
    KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent
  , ImportBlockComponent],
  templateUrl: './badge-doc.html',
})
export class BadgeDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-badge-background',         fallback: 'var(--kin-color-primary)',     description: 'Background color of the badge.' },
    { name: '--kin-badge-color',              fallback: 'var(--kin-color-on-primary)',  description: 'Text/icon color inside the badge.' },
    { name: '--kin-badge-font-weight',        fallback: 'var(--font-weight-medium)',    description: 'Font weight of the badge label.' },
    { name: '--kin-badge-font-size',          fallback: 'var(--font-size-sm)',          description: 'Base font size (overridden per size variant).' },
    { name: '--kin-badge-border-radius',      fallback: 'var(--radius-xxs)',            description: 'Border radius for the rectangular mode.' },
    { name: '--kin-badge-border-radius-round',fallback: 'var(--radius-full)',           description: 'Border radius for the pill (rounded) mode.' },
    { name: '--kin-badge-padding-block',      fallback: 'calc(var(--space-1) / 2)',     description: 'Vertical padding of the badge label.' },
    { name: '--kin-badge-padding-inline',     fallback: 'var(--space-2)',               description: 'Horizontal padding of the badge label.' },
  ];

  componentInputs: ApiProperty[] = [
    {
      name: 'text',
      type: 'string',
      default: "''",
      description: 'The label displayed inside the badge.',
    },
    {
      name: 'color',
      type: "'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'neutral'",
      description: 'The semantic color of the badge.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl'",
      default: "'md'",
      description: 'Controls the height, min-width, and font size of the badge.',
    },
    {
      name: 'rounded',
      type: 'boolean',
      default: 'true',
      description: 'When true, gives the badge fully rounded (pill) corners.',
    },
    {
      name: 'notification',
      type: 'boolean',
      default: 'false',
      description: 'When true, gives the badge fixed width and height for notification dots.',
    },
  ];

  directiveInputs: ApiProperty[] = [
    {
      name: 'text',
      type: 'string',
      default: "''",
      description: 'Text shown inside the positioned badge.',
    },
    {
      name: 'color',
      type: "'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
      description: 'Semantic color of the badge.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl'",
      default: "'sm'",
      description: 'Size of the badge. Defaults to sm which suits notification dots.',
    },
    {
      name: 'rounded',
      type: 'boolean',
      default: 'true',
      description: 'Pill shape toggle.',
    },
    {
      name: 'position',
      type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'",
      default: "'top-right'",
      description: 'Which corner of the host element the badge is anchored to.',
    },
  ];

  colorsCode = `<!-- Rectangular -->
<kin-badge [rounded]="false" color="neutral"   text="Neutral"></kin-badge>
<kin-badge [rounded]="false" color="primary"   text="Primary"></kin-badge>
<kin-badge [rounded]="false" color="secondary" text="Secondary"></kin-badge>
<kin-badge [rounded]="false" color="success"   text="Success"></kin-badge>
<kin-badge [rounded]="false" color="warning"   text="Warning"></kin-badge>
<kin-badge [rounded]="false" color="danger"    text="Danger"></kin-badge>

<!-- Pill (default) -->
<kin-badge color="neutral"   text="Neutral"></kin-badge>
<kin-badge color="primary"   text="Primary"></kin-badge>
<kin-badge color="secondary" text="Secondary"></kin-badge>
<kin-badge color="success"   text="Success"></kin-badge>
<kin-badge color="warning"   text="Warning"></kin-badge>
<kin-badge color="danger"    text="Danger"></kin-badge>`;

  sizesCode = `<kin-badge color="danger"    size="sm" text="2"></kin-badge>
<kin-badge color="primary"   size="md" text="4"></kin-badge>
<kin-badge color="success"   size="lg" text="10"></kin-badge>
<kin-badge color="secondary" size="xl" text="99+"></kin-badge>`;

  directiveCode = `<!-- Import BadgeDirective in your component -->
import { BadgeDirective } from '@kinetic-ui/core/badge';

<!-- Top-right (default) -->
<span class="material-symbols-rounded" kinBadge text="3" color="danger" size="sm">
  notifications
</span>

<!-- Top-left -->
<span class="material-symbols-rounded" kinBadge text="5" color="primary" position="top-left">
  mail
</span>

<!-- Bottom-right -->
<button kinButton variant="icon" color="primary" kinBadge [rounded]="false" text="1" color="success" position="bottom-right">
  <span class="material-symbols-rounded">shopping_cart</span>
</button>`;

  directivePositionCode = `<!-- All four corners -->
<span kinBadge text="1" position="top-right">...</span>
<span kinBadge text="2" position="top-left">...</span>
<span kinBadge text="3" position="bottom-right">...</span>
<span kinBadge text="4" position="bottom-left">...</span>`;

  stylingCode = `/* Override on a custom class */
.my-badge {
  --kin-badge-background:          #7c3aed;
  --kin-badge-color:               #ffffff;
  --kin-badge-border-radius:       var(--radius-xs);
  --kin-badge-border-radius-round: var(--radius-md);
  --kin-badge-font-weight:         var(--font-weight-bold);
}

/* Apply inline on the host element */
<kin-badge
  color="primary"
  text="Custom"
  style="--kin-badge-background: #7c3aed; --kin-badge-color: #fff;"
></kin-badge>`;
}
