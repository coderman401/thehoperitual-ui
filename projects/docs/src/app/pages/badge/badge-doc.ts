import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { BadgeDirective } from '@thehoperitual/ui/badge';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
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
    { name: '--kin-badge-font-weight',        fallback: 'var(--font-weight-bold)',    description: 'Font weight of the badge label.' },
    { name: '--kin-badge-border-radius',      fallback: 'var(--radius-inner)',            description: 'Border radius for the rectangular mode.' },
    { name: '--kin-badge-border-radius-round',fallback: 'var(--radius-full)',           description: 'Border radius for the pill (rounded) mode.' },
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
    {
      name: 'tag',
      type: 'boolean',
      default: 'false',
      description: 'When true, uses a light tint of the color with darker text instead of the solid fill.',
    },
    {
      name: 'icon',
      type: 'string | null',
      default: 'null',
      description: 'Material Symbols name shown before the text. A badge with an icon always uses the tag colors.',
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

  tagCode = `<kin-badge [tag]="true" [rounded]="false" color="neutral" text="Draft"></kin-badge>
<kin-badge [tag]="true" [rounded]="false" color="primary" text="Reading"></kin-badge>
<kin-badge [tag]="true" [rounded]="false" color="secondary" text="Science"></kin-badge>
<kin-badge [tag]="true" [rounded]="false" color="success" text="Completed"></kin-badge>
<kin-badge [tag]="true" [rounded]="false" color="warning" text="Due soon"></kin-badge>
<kin-badge [tag]="true" [rounded]="false" color="danger" text="Overdue"></kin-badge>`;

  iconCode = `<!-- Colors -->
<kin-badge icon="edit_note" color="neutral" text="Draft"></kin-badge>
<kin-badge icon="menu_book" color="primary" text="Reading"></kin-badge>
<kin-badge icon="science" color="secondary" text="Science"></kin-badge>
<kin-badge icon="check_circle" color="success" text="Completed"></kin-badge>
<kin-badge icon="schedule" color="warning" text="Due soon"></kin-badge>
<kin-badge icon="error" color="danger" text="Overdue"></kin-badge>

<!-- Sizes -->
<kin-badge icon="check_circle" [rounded]="false" color="success" size="sm" text="Small"></kin-badge>
<kin-badge icon="check_circle" [rounded]="false" color="success" size="md" text="Medium"></kin-badge>
<kin-badge icon="check_circle" [rounded]="false" color="success" size="lg" text="Large"></kin-badge>
<kin-badge icon="check_circle" [rounded]="false" color="success" size="xl" text="Extra large"></kin-badge>`;

  directiveCode = `<!-- Import BadgeDirective in your component -->
import { BadgeDirective } from '@thehoperitual/ui/badge';

<!-- Top-right (default) -->
<span kinBadge text="3" color="danger" size="sm">
  <kin-icon>notifications</kin-icon>
</span>

<!-- Top-left -->
<span kinBadge text="5" color="primary" position="top-left">
  <kin-icon>mail</kin-icon>
</span>

<!-- Bottom-right -->
<button kinButton variant="icon" color="primary" kinBadge [rounded]="false" text="1" color="success" position="bottom-right">
  <kin-icon>shopping_cart</kin-icon>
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
