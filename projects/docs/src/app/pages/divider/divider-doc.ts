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
import { DividerComponent } from '@thehoperitual/ui/divider';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    DocCssTokenTableComponent,
    ImportBlockComponent,
    DividerComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './divider-doc.html',
})
export class DividerDocComponent {
  activeTab = signal('overview');

  inputs: ApiProperty[] = [
    {
      name: 'layout',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Axis of the divider line.',
    },
    {
      name: 'type',
      type: "'solid' | 'dashed' | 'dotted'",
      default: "'solid'",
      description: 'Border style of the divider line.',
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end' | undefined",
      default: 'undefined',
      description:
        'Alignment of the label or projected content. undefined centres the content (equal flex-grow on both sides).',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description:
        "Convenience plain-text label (e.g. 'OR'). For richer content — icons, badges — project via ng-content instead.",
    },
  ];

  cssTokens: CssToken[] = [
    {
      name: '--kin-divider-color',
      fallback: 'var(--kin-color-outline-variant)',
      description: 'Color of the divider line.',
    },
    {
      name: '--kin-divider-thickness',
      fallback: 'var(--kin-hairline)',
      description: 'Width (horizontal) or height (vertical) of the divider line.',
    },
    {
      name: '--kin-divider-style',
      description: 'Line style (solid, dashed or dotted). Set automatically by the dashed and dotted variants.',
    },
    {
      name: '--kin-divider-label-color',
      fallback: 'var(--kin-color-on-surface-variant)',
      description: 'Color of the label text.',
    },
    {
      name: '--kin-divider-label-gap',
      fallback: 'var(--space-3)',
      description: 'Spacing between the label and the divider lines.',
    },
    {
      name: '--kin-divider-label-font-size',
      fallback: 'var(--font-size-sm)',
      description: 'Font size of the label.',
    },
  ];

  // ── Code snippets ──────────────────────────────────────────────────────────
  basicCode = `<!-- Simple horizontal divider -->
<kin-divider></kin-divider>

<!-- With label -->
<kin-divider label="OR"></kin-divider>`;

  layoutCode = `<!-- Horizontal (default) -->
<kin-divider></kin-divider>

<!-- Vertical — place inside a flex row; stretches to fill parent height -->
<div style="display: flex; height: 3rem; gap: 1rem;">
  <span>Left</span>
  <kin-divider layout="vertical"></kin-divider>
  <span>Right</span>
</div>`;

  typeCode = `<kin-divider type="solid" label="solid"></kin-divider>
<kin-divider type="dashed" label="dashed"></kin-divider>
<kin-divider type="dotted" label="dotted"></kin-divider>`;

  alignCode = `<kin-divider label="start" align="start"></kin-divider>
<kin-divider label="center"></kin-divider>
<kin-divider label="end" align="end"></kin-divider>`;

  customContentCode = `<!-- Project any content between the lines -->
<kin-divider>
  <kin-icon>lock</kin-icon>
  <span>Secure Section</span>
</kin-divider>`;
}
