import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { AvatarComponent } from '@kinetic-ui/core/avatar';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';

@Component({
  selector: 'doc-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, CodeBlockComponent, ApiTableComponent, AvatarComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, ImportBlockComponent],
  templateUrl: './avatar-doc.html',
})
export class AvatarDocComponent {
  activeTab = signal('overview');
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
}
