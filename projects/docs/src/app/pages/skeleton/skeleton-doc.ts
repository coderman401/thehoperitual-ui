import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@kinetic-ui/core/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import {
  CssToken,
  DocCssTokenTableComponent,
} from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { SkeletonComponent } from '@kinetic-ui/core/skeleton';
import { CardComponent } from '@kinetic-ui/core/card';

@Component({
  selector: 'doc-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    DocCssTokenTableComponent,
    ImportBlockComponent,
    SkeletonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    CardComponent
],
  templateUrl: './skeleton-doc.html',
})
export class SkeletonDocComponent {
  activeTab = signal('overview');

  inputs: ApiProperty[] = [
    {
      name: 'shape',
      type: "'rectangle' | 'square' | 'circle'",
      default: "'rectangle'",
      description: 'Visual shape of the skeleton.',
    },
    {
      name: 'borderRadius',
      type: 'string',
      default: "'md'",
      description:
        "Border radius. Pass a token key ('xxs' – 'full') or any raw CSS value ('8px'). Ignored for 'circle' which always uses full rounding.",
    },
    {
      name: 'size',
      type: 'string',
      default: "''",
      description:
        "Sets both width and height when provided (e.g. '48px', '3rem'). Overrides separate width/height inputs.",
    },
    {
      name: 'width',
      type: 'string',
      default: "'100%'",
      description: "Width of the skeleton. Applies when size is not set.",
    },
    {
      name: 'height',
      type: 'string',
      default: "'1rem'",
      description: "Height of the skeleton. Applies when size is not set.",
    },
  ];

  cssTokens: CssToken[] = [
    {
      name: '--kin-skeleton-base',
      fallback: 'color-mix(in srgb, var(--kin-color-on-surface) 6%, var(--kin-color-surface))',
      description: 'Base background color of the skeleton track.',
    },
    {
      name: '--kin-skeleton-shine',
      fallback: 'color-mix(in srgb, var(--kin-color-on-surface) 12%, transparent)',
      description: 'Translucent highlight swept by the shimmer. Works on both light and dark backgrounds.',
    },
    {
      name: '--kin-skeleton-radius',
      fallback: 'var(--radius-md)',
      description: 'Border radius. Overridden per-instance by the borderRadius input.',
    },
    {
      name: '--kin-skeleton-duration',
      fallback: '1.6s',
      description: 'Duration of one shimmer pass.',
    },
  ];

  // ── Code snippets ──────────────────────────────────────────────────────
  shapesCode = `<!-- Rectangle (default) -->
<kin-skeleton></kin-skeleton>

<!-- Square -->
<kin-skeleton shape="square" size="48px"></kin-skeleton>

<!-- Circle -->
<kin-skeleton shape="circle" size="48px"></kin-skeleton>`;

  sizingCode = `<!-- Explicit size (circle / square) -->
<kin-skeleton shape="circle" size="64px"></kin-skeleton>

<!-- Separate width & height (rectangle) -->
<kin-skeleton width="200px" height="1rem"></kin-skeleton>
<kin-skeleton width="100%" height="2rem"></kin-skeleton>`;

  borderRadiusCode = `<!-- Token key -->
<kin-skeleton borderRadius="xs"></kin-skeleton>
<kin-skeleton borderRadius="lg"></kin-skeleton>

<!-- Raw CSS value -->
<kin-skeleton borderRadius="8px"></kin-skeleton>`;

  cardCode = `<!-- Simulated card skeleton -->
<div class="skeleton-card-demo">
  <kin-skeleton shape="circle" size="48px"></kin-skeleton>
  <div class="skeleton-card-demo__lines">
    <kin-skeleton width="60%" height="0.875rem"></kin-skeleton>
    <kin-skeleton width="40%" height="0.75rem"></kin-skeleton>
  </div>
</div>
<kin-skeleton width="100%" height="120px" borderRadius="md"></kin-skeleton>`;

  customTokenCode = `<!-- Override tokens on the host element -->
<kin-skeleton
  style="--kin-skeleton-duration: 2.5s; --kin-skeleton-shine: #e0f2fe;"
  width="100%"
  height="1rem"
></kin-skeleton>`;
}
