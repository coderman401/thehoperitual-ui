import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { IconComponent, KinIconRegistry, type IconColor, type IconSize } from '@thehoperitual/ui/icon';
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
  constructor() {
    // The examples on this page use the same calls shown in the code blocks.
    inject(KinIconRegistry)
      .addSvgIconLiteral(
        'rocket',
        '<svg viewBox="0 0 24 24"><path d="M12 2c3 2 5 5.5 5 9.5 0 1.4-.3 2.7-.8 4l2.3 2.1V20l-3.5-1.4h-6L5.5 20v-2.4l2.3-2.1A10.6 10.6 0 0 1 7 11.5C7 7.5 9 4 12 2zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
      )
      .addSvgIcon('heart', '/icons/heart.svg')
      .addSvgIconLiteralInNamespace(
        'brand',
        'leaf',
        '<svg viewBox="0 0 24 24"><path d="M20 4C9 4 4 9 4 15c0 1.5.4 2.8 1 3.9C7 14 11 10.7 16 9c-4 3-6.5 6.3-8 11 1.1.6 2.5 1 4 1 6 0 8-5 8-17z"/></svg>',
      )
      .addSvgIconSetLiteralInNamespace(
        'shapes',
        '<svg xmlns="http://www.w3.org/2000/svg"><symbol id="square" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/></symbol><symbol id="circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></symbol></svg>',
      );
  }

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

  protected readonly svgUsageCode = `<kin-icon svgIcon="rocket" size="lg" color="primary" />
<kin-icon svgIcon="heart" size="lg" color="danger" />
<kin-icon svgIcon="brand:leaf" size="lg" color="success" />
<kin-icon svgIcon="shapes:square" size="lg" color="warning" />`;

  protected readonly svgRegisterCode = `import { KinIconRegistry } from '@thehoperitual/ui/icon';

export class AppComponent {
  constructor() {
    inject(KinIconRegistry)
      // Fetched the first time it is drawn. Use an absolute path or URL.
      .addSvgIcon('heart', '/icons/heart.svg')
      // Markup you already have, for example imported with a bundler.
      .addSvgIconLiteral('rocket', '<svg viewBox="0 0 24 24">…</svg>');
  }
}`;

  protected readonly svgSetCode = `inject(KinIconRegistry)
  // A namespace keeps names from clashing. Use it as svgIcon="brand:leaf".
  .addSvgIconInNamespace('brand', 'leaf', '/icons/leaf.svg')
  // A set holds many icons, each with an id. Use it as svgIcon="shapes:square".
  .addSvgIconSetInNamespace('shapes', '/icons/shapes.svg');`;

  protected readonly registryMethods: ApiProperty[] = [
    { name: 'addSvgIcon(name, url)', type: 'this', default: '', description: 'Registers an icon fetched from the URL when it is first drawn.' },
    { name: 'addSvgIconLiteral(name, svg)', type: 'this', default: '', description: 'Registers an icon from SVG markup.' },
    { name: 'addSvgIconInNamespace(namespace, name, url)', type: 'this', default: '', description: 'Same as addSvgIcon, used as namespace:name.' },
    { name: 'addSvgIconLiteralInNamespace(namespace, name, svg)', type: 'this', default: '', description: 'Same as addSvgIconLiteral, used as namespace:name.' },
    { name: 'addSvgIconSet(url)', type: 'this', default: '', description: 'Registers a file of icons, each a symbol, g or svg with an id.' },
    { name: 'addSvgIconSetLiteral(svg)', type: 'this', default: '', description: 'Registers icon set markup.' },
    { name: 'addSvgIconSetInNamespace(namespace, url)', type: 'this', default: '', description: 'Registers an icon set file in a namespace.' },
    { name: 'addSvgIconSetLiteralInNamespace(namespace, svg)', type: 'this', default: '', description: 'Registers icon set markup in a namespace.' },
    { name: 'getNamedSvgIcon(name, namespace?)', type: 'Promise<SVGSVGElement>', default: '', description: 'Resolves a fresh svg element for the icon. Rejects when no icon has that name.' },
  ];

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
    {
      name: 'svgIcon',
      type: 'string',
      default: "''",
      description: 'Name of an icon added to KinIconRegistry, as name or namespace:name. Replaces the projected text.',
    },
  ];
}
