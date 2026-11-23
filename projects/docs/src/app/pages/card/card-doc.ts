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
})
export class CardDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-card-border-radius',       fallback: 'var(--radius-md)',              description: 'Border radius of the card container.' },
    { name: '--kin-card-background',          fallback: 'var(--kin-color-surface)',       description: 'Background color of the card.' },
    { name: '--kin-card-color',               fallback: 'var(--kin-color-on-surface)',    description: 'Text color inside the card.' },
    { name: '--kin-card-border-color',        fallback: 'var(--kin-color-outline-variant)',description: 'Border color for the outlined variant.' },
    { name: '--kin-card-border-width',        fallback: '1px',                            description: 'Border width for the outlined variant.' },
    { name: '--kin-card-background-hover',    fallback: 'var(--kin-color-surface-hover)', description: 'Background on hover for interactive cards.' },
    { name: '--kin-card-border-color-hover',  fallback: 'var(--kin-color-outline)',       description: 'Border color on hover for interactive outlined cards.' },
    { name: '--kin-card-footer-border-color', fallback: 'var(--kin-color-outline-variant)',description: 'Border color of the card footer divider.' },
    { name: '--kin-card-footer-padding',      fallback: 'var(--space-4) var(--space-6)', description: 'Padding of the card footer.' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'variant',
      type: "'elevated' | 'outlined' | 'glass'",
      default: "'elevated'",
      description: 'elevated: outline with a solid bottom edge. outlined: flat outline. glass: flat tinted panel.',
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
      description: 'Deprecated. Cards have no shadows; depth comes from the bottom edge of the elevated variant.',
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
<kin-card variant="elevated" [interactive]="true" padding="lg">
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

  glassCode = `<kin-card variant="glass" padding="lg">
  ...
</kin-card>`;

  stylingCode = `/* Custom card with brand colors */
.my-card {
  --kin-card-border-radius:    var(--radius-xl);
  --kin-card-background:       var(--kin-color-surface-container);
  --kin-card-border-color:     var(--kin-color-primary-border);
}`;
}
