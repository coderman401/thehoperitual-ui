import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IconComponent, type IconColor, type IconSize } from '@thehoperitual/ui/icon';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { type ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

const sizes = ['sm', 'md', 'lg', 'xl'] satisfies readonly IconSize[];
const colors = [
  'inherit',
  'primary',
  'secondary',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
] satisfies readonly IconColor[];

@Component({
  selector: 'doc-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    DocPageComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ImportBlockComponent,
  ],
  templateUrl: './icon-doc.html',
})
export class IconDocComponent {
  protected readonly activeTab = signal('overview');
  protected readonly sizes = sizes;
  protected readonly colors = colors;
  protected readonly catalogUrl =
    'https://fonts.google.com/icons?icon.set=Material+Symbols&icon.style=Rounded';

  protected readonly fontCode = `<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&amp;display=block"
/>`;

  protected readonly basicCode = `<kin-icon>clear</kin-icon>
<kin-icon size="sm" color="secondary">arrow_forward</kin-icon>`;

  protected readonly sizeCode = sizes
    .map((size) => `<kin-icon size="${size}">star</kin-icon>`)
    .join('\n');

  protected readonly colorCode = colors
    .map((color) => `<kin-icon color="${color}">palette</kin-icon>`)
    .join('\n');

  protected readonly labelCode = `<kin-icon color="success" label="Verified">verified</kin-icon>

<button type="button" aria-label="Clear">
  <kin-icon>clear</kin-icon>
</button>`;

  protected readonly inputs: ApiProperty[] = [
    {
      name: 'size',
      type: sizes.map((size) => `'${size}'`).join(' | '),
      default: "'md'",
      description: 'Glyph size. The presets are 20, 24, 32, and 48 px at a 16 px root font size.',
    },
    {
      name: 'color',
      type: colors.map((color) => `'${color}'`).join(' | '),
      default: "'inherit'",
      description: 'Inherits the surrounding text color or uses a semantic theme color.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Accessible name for a standalone icon. Leave empty for decorative icons.',
    },
  ];
}
