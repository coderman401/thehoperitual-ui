import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';

@Component({
  selector: 'doc-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, CodeBlockComponent, ApiTableComponent, ButtonComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './button-doc.html',
})
export class ButtonDocComponent {
  activeTab = signal('overview');
  inputs: ApiProperty[] = [
    {
      name: 'variant',
      type: "'raised' | 'filled' | 'outlined' | 'text' | 'gradient' | 'link' | 'icon'",
      default: "'raised'",
      description: 'The visual style variant.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'",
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

  basicCode = `<button kinButton color="primary">Primary</button>
<button kinButton variant="filled" color="secondary">Filled</button>
<button kinButton variant="outlined" color="success">Outlined</button>
<button kinButton variant="text" color="danger">Text</button>
<button kinButton variant="gradient" color="warning">Gradient</button>`;

  customizationCode = `<button kinButton [fullWidth]="true">Full Width</button>
<button kinButton [roundCorner]="true">Round Corner</button>`;

  sizeCode = `<button kinButton size="sm">Small</button>
<button kinButton size="md">Medium</button>
<button kinButton size="lg">Large</button>`;

  stateCode = `<button kinButton [disabled]="true">Disabled</button>
<button kinButton [loading]="true">Loading</button>`;

  cssTokens = `.kin-btn {
  --kin-color-primary
  --kin-color-on-primary
  --shadow-primary
  --shadow-primary-light
  --kin-color-secondary
  --kin-color-on-secondary
}
`;
}
