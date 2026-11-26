import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { AvatarComponent } from '@thehoperitual/ui/avatar';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent, CodeBlockComponent, ApiTableComponent, AvatarComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './avatar-doc.html',
})
export class AvatarDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-avatar-border-radius',         fallback: 'var(--radius-full)',  description: 'Border radius for the circle shape.' },
    { name: '--kin-avatar-border-radius-square',  fallback: 'var(--radius-inner)',   description: 'Border radius for the square shape.' },
    { name: '--kin-avatar-border-radius-rounded', fallback: 'var(--radius-base)',   description: 'Border radius for the rounded shape.' },
    { name: '--kin-avatar-background',            fallback: 'var(--kin-color-neutral)',    description: 'Background color of the avatar.' },
    { name: '--kin-avatar-color',                 fallback: 'var(--kin-color-on-neutral)', description: 'Text/icon color inside the avatar.' },
    { name: '--kin-avatar-border-width',          fallback: 'var(--kin-hairline)',                description: 'Border width of the avatar.' },
    { name: '--kin-avatar-border-color',          fallback: 'var(--kin-color-outline-variant)',        description: 'Border color of the avatar.' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl' | '2xl'",
      default: "'md'",
      description: 'Controls the physical dimensions and internal font size of the avatar.',
    },
    {
      name: 'shape',
      type: "'square' | 'circle'",
      default: "'circle'",
      description: 'Determines the border radius of the avatar.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: 'undefined',
      description: 'Semantic background and text color to apply when rendering a label or icon.',
    },
    {
      name: 'image',
      type: 'string',
      default: 'undefined',
      description: 'URL of the image to display. If provided, overrides icon and label.',
    },
    {
      name: 'icon',
      type: 'string',
      default: 'undefined',
      description: 'Material Symbols Rounded icon name to display.',
    },
    {
      name: 'label',
      type: 'string',
      default: 'undefined',
      description: 'Text string (usually initials like "KH") to display.',
    },
    {
      name: 'alt',
      type: 'string',
      default: "''",
      description:
        'Alt text applied to the internal <img> tag. Leave blank for decorative avatars.',
    },
  ];

  outputs: ApiProperty[] = [
    {
      name: 'imageError',
      type: 'EventEmitter<Event>',
      default: 'undefined',
      description: 'Fired when the image fails to load',
    },
  ];

  basicCode = `<!-- Basic Label -->
<kin-avatar label="KH" color="primary"></kin-avatar>

<!-- Icon -->
<kin-avatar icon="person" color="secondary"></kin-avatar>

<!-- Image -->
<kin-avatar image="https://i.pravatar.cc/150?u=a04258a2462d826712d"></kin-avatar>`;

  colorsCode = `<kin-avatar label="PR" color="primary"></kin-avatar>
<kin-avatar label="SE" color="secondary"></kin-avatar>
<kin-avatar label="SU" color="success"></kin-avatar>
<kin-avatar label="WA" color="warning"></kin-avatar>
<kin-avatar label="DA" color="danger"></kin-avatar>`;

  sizesCode = `<kin-avatar size="sm" label="SM" ></kin-avatar>
<kin-avatar size="md" label="MD" color="primary"></kin-avatar>
<kin-avatar size="lg" label="LG" color="secondary"></kin-avatar>
<kin-avatar size="xl" label="XL" color="success"></kin-avatar>
<kin-avatar size="2xl" label="2X" color="warning"></kin-avatar>`;

  shapesCode = `<!-- Default (circle) -->
<kin-avatar shape="circle" image="https://i.pravatar.cc/150?u=a04258a2462d826712d"></kin-avatar>

<!-- Square -->
<kin-avatar shape="square" image="https://i.pravatar.cc/150?u=a04258a2462d826712d"></kin-avatar>`;

  getEpoch(): string {
    return Date.now()?.toString();
  }

  stylingCode = `/* Custom avatar with a ring */
.my-avatar {
  --kin-avatar-border-width:   3px;
  --kin-avatar-border-color:   var(--kin-color-primary);
  --kin-avatar-border-radius:  var(--radius-md);
}`;
}
