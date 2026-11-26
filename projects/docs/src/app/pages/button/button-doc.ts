import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, DocCssTokenTableComponent, DocPageComponent, CodeBlockComponent, ApiTableComponent, ButtonComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './button-doc.html',
})
export class ButtonDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-btn-border-radius',       fallback: 'var(--radius-base)',            description: 'Default border radius of the button.' },
    { name: '--kin-btn-border-radius-round', fallback: 'var(--radius-full)',           description: 'Border radius for the round variant.' },
    { name: '--kin-btn-border-radius-icon',  fallback: 'var(--radius-base)',          description: 'Border radius for the icon button variant.' },
    { name: '--kin-btn-font-weight',         fallback: 'var(--font-weight-bold)',   description: 'Font weight of the button label.' },
    { name: '--kin-btn-letter-spacing',      fallback: 'var(--letter-spacing-base)',                      description: 'Letter spacing of the button label.' },
    { name: '--kin-btn-text-transform', description: 'Text transform of the button label (uppercase by default; link buttons are never transformed).' },
    { name: '--kin-btn-border-width',        fallback: 'var(--kin-border-width)',                       description: 'Border width for outlined/ghost variants.' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'variant',
      type: "'raised' | 'filled' | 'outlined' | 'text' | 'gradient' | 'link' | 'icon'",
      default: "'raised'",
      description: 'raised: fill with a pressable bottom edge. filled: flat fill. outlined, text, link, icon as named. gradient is a deprecated alias of raised.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'danger' | 'neutral'",
      default: "'primary'",
      description: 'The semantic color palette.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the button.',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      default: 'false',
      description: 'Spans the button to 100% of its container width.',
    },
    {
      name: 'roundCorner',
      type: 'boolean',
      default: 'false',
      description: 'Applies fully rounded corners (pill shape).',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description: 'Shows a spinner and disables interaction.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the button.',
    },
    {
      name: 'readonly',
      type: 'boolean',
      default: 'false',
      description: 'Disables hover and active visual states without disabling the button.',
    },
  ];

  basicCode = `<!-- variant: raised (default) | filled | outlined | text | link | icon -->
<!-- color: primary (default) | secondary | info | success | danger | warning | neutral -->
<button kinButton>Save</button>
<button kinButton variant="filled" color="secondary">Filled</button>
<button kinButton variant="outlined" color="success">Outlined</button>
<button kinButton variant="text" color="danger">Text</button>
<button kinButton variant="icon" aria-label="Add">
  <kin-icon>add</kin-icon>
</button>`;

  customizationCode = `<button kinButton [fullWidth]="true">Full Width</button>
<button kinButton [roundCorner]="true">Round Corner</button>`;

  sizeCode = `<button kinButton size="sm">Small</button>
<button kinButton size="md">Medium</button>
<button kinButton size="lg">Large</button>`;

  stateCode = `<button kinButton [disabled]="true">Disabled</button>
<button kinButton [loading]="true">Loading</button>`;

  cssTokensCode = `.kin-btn {
  --kin-color-primary          /* fill */
  --kin-color-on-primary       /* label on the fill */
  --kin-color-primary-edge     /* solid bottom edge */
  --kin-color-primary-text     /* label of outlined / text buttons */
  --kin-color-primary-border   /* outline of outlined buttons */
  --kin-color-primary-ring     /* focus ring */
}
`;

  stylingCode = `/* A softer, sentence-case button */
.my-btn {
  --kin-btn-border-radius:  var(--radius-inner);
  --kin-btn-text-transform: none;
  --kin-btn-letter-spacing: 0;
}`;
}
