import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';
import { JsonPipe } from '@angular/common';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { KinListComponent, KinListItemComponent } from '@thehoperitual/ui/list';
import { AvatarComponent } from '@thehoperitual/ui/avatar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'doc-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, 
    KinTabPanelComponent, CodeBlockComponent, ApiTableComponent, ImportBlockComponent, 
    DocCssTokenTableComponent, KinListComponent, KinListItemComponent, AvatarComponent, FormsModule,
    JsonPipe
  ],
  templateUrl: './list-doc.html',
})
export class ListDocComponent {
  activeTab = signal('overview');

  singleSelected = signal<string>('apple');
  multiSelected = signal<string[]>(['apple', 'banana']);

  listInputs: ApiProperty[] = [
    {
      name: 'selectionMode',
      type: "'none' | 'single' | 'multi'",
      default: "'none'",
      description: 'Whether the list supports selection. Single uses radio buttons, multi uses checkboxes.',
    },
    {
      name: 'dense',
      type: 'boolean',
      default: 'false',
      description: 'Reduces padding for a denser layout.',
    },
    {
      name: 'bordered',
      type: 'boolean',
      default: 'false',
      description: 'Adds a border around the list container.',
    },
    {
      name: 'dividers',
      type: 'boolean',
      default: 'false',
      description: 'Adds horizontal dividers between list items.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the entire list.',
    }
  ];

  itemInputs: ApiProperty[] = [
    {
      name: 'value',
      type: 'any',
      default: 'undefined',
      description: 'Value associated with this list item, used for selection.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the specific list item.',
    },
    {
      name: 'clickable',
      type: 'boolean',
      default: 'false',
      description: 'Adds hover effects and emits itemClick events when clicked.',
    },
    {
      name: 'lines',
      type: '1 | 2 | 3',
      default: '1',
      description: 'Number of text lines this item contains (adjusts min-height).',
    }
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-list-background', fallback: 'transparent', description: 'Background of the list container.' },
    { name: '--kin-list-border-color', description: 'Border color of the bordered list.' },
    { name: '--kin-list-border-radius', description: 'Border radius of the bordered list and its items.' },
    { name: '--kin-list-item-background', description: 'Resting background of a list item.' },
    { name: '--kin-list-item-background-hover', fallback: 'var(--kin-color-surface-hover)', description: 'Background of a clickable item on hover.' },
    { name: '--kin-list-item-background-selected', fallback: 'var(--kin-color-primary-subtle)', description: 'Background of a selected item.' },
    { name: '--kin-list-item-color', description: 'Text color of a list item.' },
    { name: '--kin-list-item-color-secondary', description: 'Text color of secondary (supporting) text.' },
    { name: '--kin-list-item-divider-color', description: 'Color of the divider between items.' },
    { name: '--kin-list-item-min-height', fallback: '3rem', description: 'Minimum height of a single-line list item.' },
  ];

  basicCode = `<kin-list bordered dividers>
  <kin-list-item>First item</kin-list-item>
  <kin-list-item>Second item</kin-list-item>
  <kin-list-item>Third item</kin-list-item>
</kin-list>`;

  avatarCode = `<kin-list>
  <kin-list-item lines="2" clickable>
    <kin-avatar kinListItemStart name="John Doe" size="2"></kin-avatar>
    John Doe
    <span kinListItemLine2>john.doe@example.com</span>
  </kin-list-item>
  <kin-list-item lines="2" clickable>
    <kin-avatar kinListItemStart name="Jane Smith" size="2"></kin-avatar>
    Jane Smith
    <span kinListItemLine2>jane.smith@example.com</span>
  </kin-list-item>
</kin-list>`;

  selectionCode = `<!-- Single Selection -->
<kin-list selectionMode="single" [(ngModel)]="selectedValue" bordered>
  <kin-list-item value="apple">Apple</kin-list-item>
  <kin-list-item value="banana">Banana</kin-list-item>
</kin-list>

<!-- Multi Selection -->
<kin-list selectionMode="multi" [(ngModel)]="selectedValues" bordered>
  <kin-list-item value="apple">Apple</kin-list-item>
  <kin-list-item value="banana">Banana</kin-list-item>
</kin-list>`;
}
