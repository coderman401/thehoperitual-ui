import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { BlockUIComponent, KinBlockContentDirective } from '@thehoperitual/ui/block-ui';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { CardComponent } from '@thehoperitual/ui/card';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-block-ui',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    DocCssTokenTableComponent,
    ImportBlockComponent,
    BlockUIComponent,
    ButtonComponent,
    BadgeComponent,
    CardComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    KinBlockContentDirective
],
  templateUrl: './block-ui-doc.html',
})
export class BlockUIDocComponent {
  activeTab = signal('overview');
  isBlocked = signal(false);
  isPageBlocked = signal(false);

  toggleBlock(): void {
    this.isBlocked.update((v) => !v);
  }

  togglePageBlock(): void {
    this.isPageBlocked.set(true);
    setTimeout(() => this.isPageBlocked.set(false), 250000);
  }

  inputs: ApiProperty[] = [
    {
      name: 'blocked',
      type: 'boolean',
      default: 'false',
      description: 'When true, renders the blocking overlay over the target or slotted content.',
    },
    {
      name: 'target',
      type: 'HTMLElement | any',
      default: 'null',
      description: 'Dynamically attaches the overlay inside this target element or component (e.g. [target]="myCard").',
    },
    {
      name: 'fullPage',
      type: 'boolean',
      default: 'false',
      description:
        'When true, the backdrop uses position: fixed to cover the entire viewport.',
    },
    {
      name: 'icon',
      type: 'string | null',
      default: "'lock'",
      description:
        'Material Symbol icon name shown by default. Set to null to hide. Ignored when [kinBlockContent] is projected.',
    },
    {
      name: 'message',
      type: 'string',
      default: "''",
      description:
        'Short status text shown below the icon. Ignored when [kinBlockContent] is projected.',
    },
  ];

  cssTokens: CssToken[] = [
    {
      name: '--kin-block-ui-backdrop',
      description: 'Background color of the blocking overlay backdrop.',
    },
    {
      name: '--kin-block-ui-border-radius',
      description: 'Border radius of the overlay (inherits the host by default).',
    },
    {
      name: '--kin-block-ui-icon-color',
      description: 'Color of the default lock icon.',
    },
    {
      name: '--kin-block-ui-icon-size',
      description: 'Font-size of the default Material Symbol icon.',
    },
    {
      name: '--kin-block-ui-message-color',
      description: 'Color of the default message text.',
    },
    {
      name: '--kin-block-ui-z-index',
      description: 'Stack order of the backdrop.',
    },
  ];

  // ── Code snippets ──────────────────────────────────────────────────────────
  basicCode = `<kin-card variant="outlined" #productCard>
  <div card-media class="product-card__image">…</div>
  <div class="product-card__body">
    <kin-badge text="Electronics" color="primary" [rounded]="true"></kin-badge>
    <h3 class="product-card__name">Wireless Headphones</h3>
    <span class="product-card__price">$129.00</span>
    <button kin-button [fullWidth]="true">Add to Cart</button>
  </div>
</kin-card>

<!-- BlockUI dynamically attaches to the card -->
<kin-block-ui [blocked]="isBlocked()" [target]="productCard"></kin-block-ui>

<button kin-button variant="outlined" (click)="toggleBlock()">
  {{ isBlocked() ? 'Unblock' : 'Block content' }}
</button>`;

  variantsCode = `<!-- ① Out of Stock — icon + message inputs -->
<kin-card variant="outlined">
  …card content…
  <kin-block-ui [blocked]="true" icon="inventory_2" message="Out of Stock"></kin-block-ui>
</kin-card>

<!-- ② Coming Soon — custom kinBlockContent template -->
<kin-card variant="outlined">
  …card content…
  <kin-block-ui [blocked]="true">
    <div kinBlockContent class="status-overlay status-overlay--info">
      <kin-icon class="status-overlay__icon">schedule</kin-icon>
      <strong class="status-overlay__title">Coming Soon</strong>
      <p class="status-overlay__desc">Expected in Q1 2025</p>
    </div>
  </kin-block-ui>
</kin-card>

<!-- ③ Members Only — with a CTA button -->
<kin-card variant="outlined">
  …card content…
  <kin-block-ui [blocked]="true">
    <div kinBlockContent class="status-overlay status-overlay--premium">
      <kin-icon class="status-overlay__icon">workspace_premium</kin-icon>
      <strong class="status-overlay__title">Members Only</strong>
      <p class="status-overlay__desc">Available on the Pro plan</p>
      <button kin-button size="sm">Upgrade Plan</button>
    </div>
  </kin-block-ui>
</kin-card>`;

  customContentCode = `<kin-card variant="outlined">
  …card content…

  <!-- Fully custom overlay via kinBlockContent -->
  <kin-block-ui [blocked]="true">
    <div kinBlockContent class="status-overlay">
      <kin-icon>lock</kin-icon>
      <strong>Out of Stock</strong>
      <p>Join the waitlist to be notified.</p>
      <button kin-button size="sm" variant="outlined">Notify Me</button>
    </div>
  </kin-block-ui>
</kin-card>`;

//   fullPageCode = `<kin-block-ui [blocked]="isLoading" [fullPage]="true" icon="cached" message="Loading…">
// </kin-block-ui>`;
}
