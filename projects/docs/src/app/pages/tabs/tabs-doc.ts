import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, KinTabContentDirective } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, DocCssTokenTableComponent, DocPageComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    KinTabContentDirective,
    ApiTableComponent,
    CodeBlockComponent
    , ImportBlockComponent],
  templateUrl: './tabs-doc.html',
})
export class TabsDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-tabs-border-color',              fallback: 'var(--kin-color-outline-variant)', description: 'Bottom border color of the default tab list.' },
    { name: '--kin-tabs-tab-color',                 fallback: 'var(--kin-color-on-surface-variant)',description: 'Text color of inactive tabs.' },
    { name: '--kin-tabs-tab-color-selected',        fallback: 'var(--kin-color-primary-text)',          description: 'Text color of the selected tab.' },
    { name: '--kin-tabs-tab-color-hover',           fallback: 'var(--kin-color-on-surface)',       description: 'Text color on hover.' },
    { name: '--kin-tabs-tab-font-size',             fallback: 'var(--font-size-sm)',               description: 'Font size of tab labels.' },
    { name: '--kin-tabs-tab-font-weight',           fallback: 'var(--font-weight-bold)',         description: 'Font weight of tab labels.' },
    { name: '--kin-tabs-indicator-color',           fallback: 'var(--kin-color-primary-border)',          description: 'Color of the sliding indicator in the default variant.' },
    { name: '--kin-tabs-indicator-height',          fallback: 'var(--kin-edge)',                               description: 'Height of the sliding indicator.' },
    { name: '--kin-tabs-indicator-border-radius', description: 'Border radius of the sliding indicator.' },
    { name: '--kin-tabs-seg-border-radius',         fallback: 'var(--radius-base)',                  description: 'Border radius of the segmented container.' },
    { name: '--kin-tabs-seg-background',            fallback: 'var(--kin-color-surface-muted)',  description: 'Background of the segmented container.' },
    { name: '--kin-tabs-seg-padding', description: 'Padding of the segmented container.' },
    { name: '--kin-tabs-seg-gap', description: 'Gap between segments.' },
    { name: '--kin-tabs-seg-tab-border-radius', description: 'Border radius of each segment.' },
    { name: '--kin-tabs-seg-indicator-background',  fallback: 'var(--kin-color-surface)',          description: 'Background of the active segment indicator.' },
  ];
  selectedDefaultTab = signal('home');
  selectedSegmentedTab = signal('monthly');
  lazyTab = signal('instant');
  alignTab = signal('first');
  stretchTab = signal('yes');
  scrollTab = signal('tab-5');

  // Generate 20 tabs
  manyTabs = Array.from({ length: 20 }, (_, i) => `tab-${i + 1}`);

  // --- API Tables ---
  tabListApi: ApiProperty[] = [
    { name: 'variant', type: "'default' | 'segmented'", default: "'default'", description: 'The visual style variant of the tab list.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Controls the font size and padding.' },
    { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Controls the flex alignment of the tabs.' },
    { name: 'stretch', type: 'boolean', default: 'false', description: 'Whether the tabs should stretch to fill the available width evenly.' },
    { name: '[(selectedTab)]', type: 'ModelSignal<string>', default: 'undefined', description: 'Two-way binding for the active tab value.' },
  ];

  tabApi: ApiProperty[] = [
    { name: 'value', type: 'string', default: 'undefined', description: 'The unique identifier for the tab (required).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the tab is disabled.' },
  ];

  tabPanelApi: ApiProperty[] = [
    { name: 'value', type: 'string', default: 'undefined', description: 'The unique identifier matching the tab value (required).' },
  ];

  tabContentApi: ApiProperty[] = [
    { name: 'kinTabContent', type: 'Directive', default: '-', description: 'Structural directive to enable lazy loading (deferrable content) for the tab panel.' },
  ];

  // --- Code Snippets ---
  defaultTabsCode = `<kin-tabs>
  <kin-tab-list [(selectedTab)]="activeTab">
    <button kin-tab value="home">
      <kin-icon>home</kin-icon> Home
    </button>
    <button kin-tab value="profile">Profile</button>
    <button kin-tab value="settings" disabled>Settings</button>
  </kin-tab-list>

  <kin-tab-panel value="home">
    <p>Welcome to the home tab!</p>
  </kin-tab-panel>

  <kin-tab-panel value="profile">
    <p>This is the profile tab content.</p>
  </kin-tab-panel>

  <kin-tab-panel value="settings">
    <p>Settings are disabled.</p>
  </kin-tab-panel>
</kin-tabs>`;

  segmentedTabsCode = `<kin-tabs>
  <kin-tab-list variant="segmented" [(selectedTab)]="billingCycle">
    <button kin-tab value="monthly">Monthly billing</button>
    <button kin-tab value="yearly">Yearly billing (-20%)</button>
  </kin-tab-list>

  <kin-tab-panel value="monthly">
    <p>You selected monthly billing at $10/mo.</p>
  </kin-tab-panel>

  <kin-tab-panel value="yearly">
    <p>You selected yearly billing at $96/yr.</p>
  </kin-tab-panel>
</kin-tabs>`;

  lazyTabsCode = `<kin-tabs>
  <kin-tab-list [(selectedTab)]="lazyTab">
    <button kin-tab value="instant">Instant</button>
    <button kin-tab value="deferred">Deferred Content</button>
  </kin-tab-list>

  <kin-tab-panel value="instant">
    <p>This content renders immediately.</p>
  </kin-tab-panel>

  <kin-tab-panel value="deferred">
    <ng-template kinTabContent>
      <!-- Complex components placed here will not instantiate until the tab is opened -->
      <app-heavy-chart></app-heavy-chart>
    </ng-template>
  </kin-tab-panel>
</kin-tabs>`;

  alignTabsCode = `<kin-tabs>
  <kin-tab-list align="center" [(selectedTab)]="alignTab">
    <button kin-tab value="start">Left</button>
    <button kin-tab value="center">Center</button>
    <button kin-tab value="end">Right</button>
  </kin-tab-list>
</kin-tabs>`;

  stretchTabsCode = `<kin-tabs>
  <kin-tab-list [stretch]="true" [(selectedTab)]="stretchTab">
    <button kin-tab value="yes">Yes</button>
    <button kin-tab value="no">No</button>
    <button kin-tab value="maybe">Maybe</button>
  </kin-tab-list>
</kin-tabs>`;

  scrollTabsCode = `<kin-tabs>
  <kin-tab-list [(selectedTab)]="scrollTab">
    @for (tab of manyTabs; track tab) {
      <button kin-tab [value]="tab">Item {{ $index + 1 }}</button>
    }
  </kin-tab-list>
</kin-tabs>`;

  stylingCode = `/* Custom tabs with secondary color indicator */
.my-tabs {
  --kin-tabs-indicator-color:      var(--kin-color-secondary);
  --kin-tabs-tab-color-selected:   var(--kin-color-secondary);
  --kin-tabs-indicator-height:     3px;
}`;
}
