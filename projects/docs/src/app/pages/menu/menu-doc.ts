import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { ButtonToggleComponent, ButtonToggleGroupComponent } from '@thehoperitual/ui/button-toggle';
import { DividerComponent } from '@thehoperitual/ui/divider';
import { IconComponent } from '@thehoperitual/ui/icon';
import {
  MenuComponent,
  MenuGroupComponent,
  MenuItemComponent,
  MenuPosition,
  MenuSize,
  MenuTriggerDirective,
} from '@thehoperitual/ui/menu';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'doc-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    DocCssTokenTableComponent,
    ButtonComponent,
    ButtonToggleComponent,
    ButtonToggleGroupComponent,
    DividerComponent,
    IconComponent,
    MenuComponent,
    MenuGroupComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    RouterLink,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './menu-doc.html',
})
export class MenuDocComponent {
  readonly activeTab = signal('overview');

  // Live demos
  readonly basicChoice = signal<unknown>(null);
  readonly nestedChoice = signal<unknown>(null);
  readonly size = signal<MenuSize>('sm');
  readonly position = signal<MenuPosition>('bottom-end');

  triggerInputs: ApiProperty[] = [
    { name: 'kinMenuTriggerFor', type: 'Menu', default: 'undefined', description: 'The menu to open, from #name="ngMenu".' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the button.' },
  ];

  menuInputs: ApiProperty[] = [
    { name: 'position', type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", default: "'bottom-start'", description: 'Preferred corner of the trigger. Flips when there is no room. Nested menus open beside their item instead.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Item height and text size. A nested menu follows its parent unless it sets sm or lg.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable every item.' },
    { name: 'id', type: 'string', default: 'generated', description: 'Id of the menu element.' },
  ];

  menuOutputs: ApiProperty[] = [
    { name: 'itemSelected', type: 'unknown', description: 'The value of the chosen item. The root menu also reports nested choices.' },
  ];

  itemInputs: ApiProperty[] = [
    { name: 'value', type: 'unknown', default: 'required', description: 'What itemSelected reports. Keep it unique across the menu and its nested menus.' },
    { name: 'submenu', type: 'Menu', default: 'undefined', description: 'A nested menu to open, from #name="ngMenu".' },
    { name: 'icon', type: 'string', default: "''", description: 'Material Symbols name shown before the label.' },
    { name: 'shortcut', type: 'string', default: "''", description: 'Shortcut shown after the label. Display only: your app handles the keys.' },
    { name: 'color', type: "'neutral' | 'danger'", default: "'neutral'", description: 'Use danger for an action that deletes or cannot be undone.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'The item can take focus but cannot be chosen.' },
    { name: 'id', type: 'string', default: 'generated', description: 'Id of the item element.' },
  ];

  groupInputs: ApiProperty[] = [
    { name: 'label', type: 'string', default: 'required', description: 'Heading above the items, and the name of the group.' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-menu-background', description: 'Background of the menu.' },
    { name: '--kin-menu-border-radius', description: 'Corner radius of the menu.' },
    { name: '--kin-menu-padding', description: 'Space between the menu edge and its items.' },
    { name: '--kin-menu-min-width', description: 'Narrowest the menu gets.' },
    { name: '--kin-menu-max-width', description: 'Widest the menu gets. Longer labels wrap.' },
    { name: '--kin-menu-group-label-color', description: 'Colour of a group label.' },
    { name: '--kin-menu-item-padding', description: 'Padding of an item. The sm and lg sizes set their own.' },
    { name: '--kin-menu-item-gap', description: 'Space between the icon, label and shortcut.' },
    { name: '--kin-menu-item-border-radius', description: 'Corner radius of an item.' },
    { name: '--kin-menu-item-font-size', description: 'Label size. The sm and lg sizes set their own.' },
    { name: '--kin-menu-item-icon-size', description: 'Icon size. The sm and lg sizes set their own.' },
    { name: '--kin-menu-item-color', description: 'Label colour.' },
    { name: '--kin-menu-item-icon-color', description: 'Icon and arrow colour.' },
    { name: '--kin-menu-item-shortcut-color', description: 'Shortcut colour.' },
    { name: '--kin-menu-item-background-active', description: 'Background of the item under the pointer or with focus.' },
    { name: '--kin-menu-item-focus-ring-color', description: 'Keyboard focus ring colour.' },
  ];

  basicCode = `<button kinButton [kinMenuTriggerFor]="lesson">Lesson options</button>

<kin-menu #lesson="ngMenu" aria-label="Lesson options" (itemSelected)="choice.set($event)">
  <button kinMenuItem value="rename">Rename</button>
  <button kinMenuItem value="duplicate">Duplicate</button>
  <button kinMenuItem value="archive">Archive</button>
</kin-menu>`;

  nestedCode = `<button kinButton [kinMenuTriggerFor]="course">Course options</button>

<kin-menu #course="ngMenu" aria-label="Course options" (itemSelected)="choice.set($event)">
  <button kinMenuItem value="edit" icon="edit">Edit course</button>
  <button kinMenuItem value="share" icon="share" [submenu]="share">Share</button>
  <button kinMenuItem value="move" icon="folder" [submenu]="move">Move to</button>
</kin-menu>

<kin-menu #share="ngMenu" aria-label="Share">
  <button kinMenuItem value="copy-link">Copy link</button>
  <button kinMenuItem value="email">Send by email</button>
  <button kinMenuItem value="export" [submenu]="exportAs">Export</button>
</kin-menu>

<kin-menu #exportAs="ngMenu" aria-label="Export">
  <button kinMenuItem value="pdf">PDF</button>
  <button kinMenuItem value="csv">CSV</button>
</kin-menu>

<kin-menu #move="ngMenu" aria-label="Move to">
  <button kinMenuItem value="drafts">Drafts</button>
  <button kinMenuItem value="published">Published</button>
</kin-menu>`;

  iconsCode = `<button kinButton variant="outlined" [kinMenuTriggerFor]="edit">Edit</button>

<kin-menu #edit="ngMenu" aria-label="Edit">
  <button kinMenuItem value="undo" icon="undo" shortcut="⌘Z">Undo</button>
  <button kinMenuItem value="copy" icon="content_copy" shortcut="⌘C">Copy</button>
  <button kinMenuItem value="paste" icon="content_paste" shortcut="⌘V">Paste</button>
</kin-menu>`;

  groupsCode = `<button kinButton variant="outlined" [kinMenuTriggerFor]="account">Account</button>

<kin-menu #account="ngMenu" aria-label="Account">
  <kin-menu-group label="Your account">
    <button kinMenuItem value="profile" icon="person">Profile</button>
    <button kinMenuItem value="settings" icon="settings">Settings</button>
  </kin-menu-group>
  <kin-menu-group label="Help">
    <button kinMenuItem value="guides" icon="menu_book">Guides</button>
    <button kinMenuItem value="contact" icon="mail">Contact us</button>
  </kin-menu-group>
</kin-menu>`;

  colorCode = `<button kinButton variant="outlined" [kinMenuTriggerFor]="file">File options</button>

<kin-menu #file="ngMenu" aria-label="File options">
  <button kinMenuItem value="download" icon="download">Download</button>
  <kin-divider />
  <button kinMenuItem value="delete" icon="delete" color="danger">Delete file</button>
</kin-menu>`;

  disabledCode = `<button kinButton variant="outlined" [kinMenuTriggerFor]="publish">Publish options</button>
<button kinButton variant="outlined" [kinMenuTriggerFor]="publish" [disabled]="true">Disabled trigger</button>

<kin-menu #publish="ngMenu" aria-label="Publish options">
  <button kinMenuItem value="preview">Preview</button>
  <button kinMenuItem value="schedule" [disabled]="true">Schedule</button>
  <button kinMenuItem value="publish">Publish now</button>
</kin-menu>`;

  linksCode = `<button kinButton variant="outlined" [kinMenuTriggerFor]="overlays">Other overlays</button>

<kin-menu #overlays="ngMenu" aria-label="Other overlays">
  <a kinMenuItem value="dropdown" routerLink="/components/dropdown">Dropdown</a>
  <a kinMenuItem value="select" routerLink="/components/select">Select</a>
</kin-menu>`;

  readonly sizeCode = computed(() => `<button kinButton variant="outlined" size="${this.size()}" [kinMenuTriggerFor]="quiz">Quiz options</button>

<kin-menu #quiz="ngMenu" size="${this.size()}" aria-label="Quiz options">
  <button kinMenuItem value="preview" icon="visibility">Preview</button>
  <button kinMenuItem value="duplicate" icon="content_copy">Duplicate</button>
  <button kinMenuItem value="archive" icon="archive">Archive</button>
</kin-menu>`);

  readonly positionCode = computed(() => `<button kinButton variant="outlined" [kinMenuTriggerFor]="sort">Sort by</button>

<kin-menu #sort="ngMenu" position="${this.position()}" aria-label="Sort by">
  <button kinMenuItem value="newest">Newest first</button>
  <button kinMenuItem value="oldest">Oldest first</button>
  <button kinMenuItem value="name">Name</button>
</kin-menu>`);

  iconTriggerCode = `<button kinButton variant="icon" color="neutral" aria-label="More options" [kinMenuTriggerFor]="more">
  <kin-icon>more_vert</kin-icon>
</button>

<kin-menu #more="ngMenu" position="bottom-end" aria-label="More options">
  <button kinMenuItem value="pin" icon="keep">Pin to top</button>
  <button kinMenuItem value="mute" icon="notifications_off">Mute</button>
</kin-menu>`;

  stylingCode = `/* A wider menu with brand-coloured highlights */
.course-menu {
  --kin-menu-min-width: 18rem;
  --kin-menu-item-background-active: var(--kin-color-primary-subtle);
  --kin-menu-item-icon-color: var(--kin-color-primary-text);
}`;
}
