import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { CardComponent } from '@kinetic-ui/core/card';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent, CodeBlockComponent, ApiTableComponent, CardComponent, ButtonComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './card-doc.html',
  styles: [
    `
      .gradient-bg {
        background: linear-gradient(45deg, #fada61 0%, #ff9188 50%, #ff5acd 100%);
        padding: 16px;
      }
    `,
  ],
})
export class CardDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-card-border-radius',       fallback: 'var(--radius-md)',              description: 'Border radius of the card container.' },
    { name: '--kin-card-background',          fallback: 'var(--kin-color-surface)',       description: 'Background color of the card.' },
    { name: '--kin-card-color',               fallback: 'var(--kin-color-on-surface)',    description: 'Text color inside the card.' },
    { name: '--kin-card-border-color',        fallback: 'var(--kin-color-outline-variant)',description: 'Border color for the outlined variant.' },
    { name: '--kin-card-border-width',        fallback: '1px',                            description: 'Border width for the outlined variant.' },
    { name: '--kin-card-shadow',              fallback: 'var(--shadow-sm)',               description: 'Box shadow for the elevated variant.' },
    { name: '--kin-card-background-hover',    fallback: 'var(--kin-color-surface-hover)', description: 'Background on hover for interactive cards.' },
    { name: '--kin-card-shadow-hover',        fallback: 'var(--shadow-lg)',               description: 'Box shadow on hover for interactive elevated cards.' },
    { name: '--kin-card-border-color-hover',  fallback: 'var(--kin-color-outline)',       description: 'Border color on hover for interactive outlined cards.' },
    { name: '--kin-card-footer-border-color', fallback: 'var(--kin-color-outline-variant)',description: 'Border color of the card footer divider.' },
    { name: '--kin-card-footer-padding',      fallback: 'var(--space-4) var(--space-6)', description: 'Padding of the card footer.' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'variant',
      type: "'elevated' | 'outlined' | 'glass'",
      default: "'elevated'",
      description: 'Visual style of the card.',
    },
    {
      name: 'padding',
      type: "'none' | 'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Pre-defined padding scales.',
    },
    {
      name: 'elevation',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
      default: "'md'",
      description: 'Elevation shadow level.',
    },
    {
      name: 'radius',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
      default: "'md'",
      description: 'Border radius level.',
    },
    {
      name: 'interactive',
      type: 'boolean',
      default: 'false',
      description: 'Adds hover/active transitions and states.',
    },
    {
      name: 'fullHeight',
      type: 'boolean',
      default: 'false',
      description: 'Sets height to 100%.',
    },
  ];

  basicCode = `<!-- Basic Elevated Card -->
<kin-card variant="elevated" elevation="lg" [interactive]="true" padding="lg">
  Content...
</kin-card>`;

  slotsCode = `<kin-card variant="elevated" padding="md" class="example-card">
  <!-- Media Slot -->
  <div card-media>
    <img ... />
  </div>

  <!-- Header Slot -->
  <div card-header>
    <h3 class="card-title">Card Anatomy</h3>
    <p class="card-subtitle">Using predefined slots</p>
  </div>

  <!-- Main Content (Default Slot) -->
  <div>
    This is the main content area of the card. It inherits the card's base padding.
  </div>

  <!-- Footer Slot -->
  <div card-footer>
    <button kinButton variant="text" size="sm">Action 1</button>
    <button kinButton variant="text" size="sm">Action 2</button>
  </div>
</kin-card>`;

  customizationCode = `<kin-card variant="outlined" padding="none" radius="xs">
  No padding, sharp corners
</kin-card>

<kin-card variant="outlined" padding="lg" radius="xl">
  Large padding, very rounded corners
</kin-card>`;

  fullHeightCode = `<div style="display: flex; align-items: stretch; gap: 16px;">
  <!-- Tall card dictating the row height -->
  <kin-card>
    <p>Tall<br>Content<br>Here</p>
  </kin-card>

  <!-- Card stretching to match the row height -->
  <kin-card [fullHeight]="true">
    <p>I stretch to fill the height!</p>
  </kin-card>
</div>`;

  glassCode = `<div class="gradient-bg">
  <kin-card variant="glass" padding="lg">
    ...
  </kin-card>
</div>`;

  stylingCode = `/* Custom card with brand colors */
.my-card {
  --kin-card-border-radius:    var(--radius-xl);
  --kin-card-background:       var(--kin-color-surface-container);
  --kin-card-border-color:     var(--kin-color-primary);
  --kin-card-shadow:           var(--shadow-md);
}`;
}
