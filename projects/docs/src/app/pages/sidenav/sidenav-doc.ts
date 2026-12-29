import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarComponent } from '@thehoperitual/ui/avatar';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { ButtonToggleComponent, ButtonToggleGroupComponent } from '@thehoperitual/ui/button-toggle';
import { IconComponent } from '@thehoperitual/ui/icon';
import { MenuComponent, MenuItemComponent, MenuTriggerDirective } from '@thehoperitual/ui/menu';
import { ProgressBarComponent } from '@thehoperitual/ui/progress';
import {
  SidenavCollapsible,
  SidenavComponent,
  SidenavGroupComponent,
  SidenavItemComponent,
  SidenavLayoutComponent,
  SidenavVariant,
} from '@thehoperitual/ui/sidenav';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

/** The page that the examples put beside the sidenav. */
@Component({
  selector: 'demo-lessons',
  imports: [ProgressBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="doc-example-col">
      @for (lesson of lessons; track lesson.name) {
        <kin-progress-bar size="sm" [label]="lesson.name" [showLabel]="true" [value]="lesson.done" />
      }
    </div>
  `,
})
export class DemoLessons {
  protected readonly lessons = [
    { name: 'Adding fractions', done: 80 },
    { name: 'Telling the time', done: 45 },
    { name: 'Reading a map', done: 10 },
  ];
}

/** The toggle button and page of an example, as code. */
const pageCode = (nav: string, heading: string) => `<div class="page">
    <button
      kinButton
      variant="icon"
      color="neutral"
      aria-label="Main navigation"
      [attr.aria-expanded]="${nav}.isExpanded()"
      (click)="${nav}.toggle()"
    >
      <kin-icon>side_navigation</kin-icon>
    </button>
    <h3>${heading}</h3>
    <demo-lessons />
  </div>`;

@Component({
  selector: 'doc-sidenav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    DocCssTokenTableComponent,
    AvatarComponent,
    BadgeComponent,
    ButtonComponent,
    ButtonToggleComponent,
    ButtonToggleGroupComponent,
    DemoLessons,
    IconComponent,
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    SidenavLayoutComponent,
    SidenavComponent,
    SidenavGroupComponent,
    SidenavItemComponent,
    RouterLink,
    RouterLinkActive,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './sidenav-doc.html',
  styleUrl: './sidenav-doc.scss',
})
export class SidenavDocComponent {
  readonly activeTab = signal('overview');

  // Live demos
  readonly basicOpen = signal(false);
  readonly basicCollapsed = signal(false);
  readonly variant = signal<SidenavVariant>('floating');
  readonly collapsible = signal<SidenavCollapsible>('icons');
  readonly folded = signal(true);
  readonly hoverFrom = signal<SidenavCollapsible>('icons');
  readonly hoverCollapsed = signal(true);
  readonly overOpen = signal(false);
  readonly endOpen = signal(false);
  readonly page = signal('Lessons');

  sidenavInputs: ApiProperty[] = [
    { name: 'label', type: 'string', default: 'required', description: 'Accessible name of the navigation, such as "Main".' },
    { name: 'mode', type: "'auto' | 'side' | 'over'", default: "'auto'", description: 'side stays beside the page, over slides over it, auto switches at 56rem.' },
    { name: 'variant', type: "'sidebar' | 'floating' | 'inset'", default: "'sidebar'", description: 'sidebar is flush with the page, floating is a detached panel, inset frames the page.' },
    { name: 'collapsible', type: "'icons' | 'offcanvas' | 'none'", default: "'icons'", description: 'What collapsed leaves beside the page: the icons, nothing, or everything.' },
    { name: 'openOnHover', type: 'boolean', default: 'false', description: 'Beside the page, expand when the pointer enters and collapse when it leaves. Sets collapsed, as a toggle button would.' },
    { name: 'position', type: "'start' | 'end'", default: "'start'", description: 'Side of the page it sits on.' },
    { name: 'opened', type: 'ModelSignal<boolean>', default: 'false', description: 'Whether it is open over the page. Goes back to false beside the page. Supports [(opened)].' },
    { name: 'collapsed', type: 'ModelSignal<boolean>', default: 'false', description: 'Whether it is collapsed beside the page. Supports [(collapsed)].' },
  ];

  sidenavMembers: ApiProperty[] = [
    { name: 'toggle()', type: 'void', description: 'Open or close it over the page, collapse or expand it beside the page.' },
    { name: 'close()', type: 'void', description: 'Close it over the page.' },
    { name: 'isExpanded()', type: 'Signal<boolean>', description: 'Whether it is fully shown. Bind aria-expanded of the toggle button to it.' },
    { name: 'isOver()', type: 'Signal<boolean>', description: 'Whether it currently slides over the page.' },
    { name: 'isModal()', type: 'Signal<boolean>', description: 'Whether it is open over the page.' },
    { name: 'isCollapsed()', type: 'Signal<boolean>', description: 'Whether it is currently collapsed beside the page.' },
  ];

  slots: ApiProperty[] = [
    { name: '[kinSidenavHeader]', type: 'attribute', description: 'Stays above the navigation, for a logo and app name. Only its first element shows in the icon rail, so start with a mark 24px wide.' },
    { name: '[kinSidenavFooter]', type: 'attribute', description: 'Stays below the navigation, for a profile or settings. Use kinSidenavItem inside it so it fits the icon rail.' },
  ];

  groupInputs: ApiProperty[] = [
    { name: 'label', type: 'string', default: 'required', description: 'Heading above the items, and the name of the group.' },
  ];

  itemInputs: ApiProperty[] = [
    { name: 'icon', type: 'string', default: "''", description: 'Material Symbols name. Needed if the sidenav collapses to icons.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Take the item out of reach.' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-sidenav-background', description: 'Background of the panel.' },
    { name: '--kin-sidenav-color', description: 'Text colour of the header and footer.' },
    { name: '--kin-sidenav-border-color', description: 'Line between the sidenav and the page.' },
    { name: '--kin-sidenav-width', description: 'Full width.' },
    { name: '--kin-sidenav-width-collapsed', description: 'Width while it shows icons only.' },
    { name: '--kin-sidenav-height', description: 'Height beside the page, and the least height of the layout.' },
    { name: '--kin-sidenav-padding', description: 'Space around the items and the footer.' },
    { name: '--kin-sidenav-gap', description: 'Space around the floating panel and the inset page.' },
    { name: '--kin-sidenav-border-radius', description: 'Corners of the floating panel, the inset page and the panel over the page.' },
    { name: '--kin-sidenav-inset-background', description: 'Ground behind the inset variant.' },
    { name: '--kin-sidenav-page-background', description: 'Background of the page framed by the inset variant.' },
    { name: '--kin-sidenav-group-label-color', description: 'Colour of a group label.' },
    { name: '--kin-sidenav-item-padding', description: 'Padding of an item.' },
    { name: '--kin-sidenav-item-gap', description: 'Space between the icon, label and badge.' },
    { name: '--kin-sidenav-item-border-radius', description: 'Corner radius of an item.' },
    { name: '--kin-sidenav-item-color', description: 'Colour of an item.' },
    { name: '--kin-sidenav-item-color-hover', description: 'Colour of an item under the pointer.' },
    { name: '--kin-sidenav-item-color-active', description: 'Colour of the current page.' },
    { name: '--kin-sidenav-item-background-hover', description: 'Background of an item under the pointer.' },
    { name: '--kin-sidenav-item-background-active', description: 'Background of the current page.' },
    { name: '--kin-sidenav-item-border-color-active', description: 'Outline of the current page, and the dot for a badge in the icon rail.' },
    { name: '--kin-sidenav-item-focus-ring-color', description: 'Keyboard focus ring colour.' },
  ];

  basicCode = `<kin-sidenav-layout>
  <kin-sidenav #nav label="Main" [(opened)]="navOpen" [(collapsed)]="navCollapsed">
    <div kinSidenavHeader>
      <kin-avatar label="H" size="sm" shape="square" color="primary" />
      <strong>Hope School</strong>
    </div>
    <kin-sidenav-group label="Learn">
      <button
        kinSidenavItem
        icon="menu_book"
        [attr.aria-current]="page() === 'Lessons' ? 'page' : null"
        (click)="page.set('Lessons')"
      >Lessons</button>
      <button
        kinSidenavItem
        icon="edit"
        [attr.aria-current]="page() === 'Practice' ? 'page' : null"
        (click)="page.set('Practice')"
      >Practice <kin-badge text="3" size="sm" /></button>
    </kin-sidenav-group>
    <kin-sidenav-group label="Class">
      <button
        kinSidenavItem
        icon="calendar_month"
        [attr.aria-current]="page() === 'Timetable' ? 'page' : null"
        (click)="page.set('Timetable')"
      >Timetable</button>
      <button kinSidenavItem icon="lock" disabled>Reports</button>
    </kin-sidenav-group>
    <div kinSidenavFooter>
      <button kinSidenavItem icon="account_circle" [kinMenuTriggerFor]="account">Asha Rao</button>
    </div>
  </kin-sidenav>

  ${pageCode('nav', '{{ page() }}')}
</kin-sidenav-layout>

<kin-menu #account="ngMenu" position="top-start" aria-label="Asha Rao">
  <button kinMenuItem value="profile" icon="person">Profile</button>
  <button kinMenuItem value="sign-out" icon="logout">Sign out</button>
</kin-menu>`;

  readonly variantCode = computed(() => `<kin-sidenav-layout>
  <kin-sidenav #nav label="Main" variant="${this.variant()}">
    <div kinSidenavHeader>
      <kin-avatar label="H" size="sm" shape="square" color="primary" />
      <strong>Hope School</strong>
    </div>
    <button kinSidenavItem icon="home" aria-current="page">Home</button>
    <button kinSidenavItem icon="menu_book">Lessons</button>
    <button kinSidenavItem icon="group">Classmates</button>
  </kin-sidenav>

  ${pageCode('nav', 'Home')}
</kin-sidenav-layout>`);

  readonly collapsibleCode = computed(() => `<kin-sidenav-layout>
  <kin-sidenav #nav label="Main" collapsible="${this.collapsible()}" [(collapsed)]="navCollapsed">
    <button kinSidenavItem icon="home" aria-current="page">Home</button>
    <button kinSidenavItem icon="edit">Practice <kin-badge text="3" size="sm" /></button>
    <button kinSidenavItem icon="group">Classmates</button>
  </kin-sidenav>

  ${pageCode('nav', 'Home')}
</kin-sidenav-layout>`);

  readonly hoverCode = computed(() => `<kin-sidenav-layout>
  <kin-sidenav #nav label="Main" openOnHover collapsible="${this.hoverFrom()}" [(collapsed)]="navCollapsed">
    <button kinSidenavItem icon="home" aria-current="page">Home</button>
    <button kinSidenavItem icon="menu_book">Lessons</button>
    <button kinSidenavItem icon="group">Classmates</button>
  </kin-sidenav>

  ${pageCode('nav', 'Home')}
</kin-sidenav-layout>`);

  modeCode = `<kin-sidenav label="Over the page" mode="over" [(opened)]="startOpen">
  <strong kinSidenavHeader>Hope School</strong>
  <button kinSidenavItem icon="home" aria-current="page">Home</button>
  <button kinSidenavItem icon="calendar_month">Timetable</button>
</kin-sidenav>
<kin-sidenav label="Over the page, end" mode="over" position="end" variant="floating" [(opened)]="endOpen">
  <strong kinSidenavHeader>Asha Rao</strong>
  <button kinSidenavItem icon="person" aria-current="page">Profile</button>
  <button kinSidenavItem icon="logout">Sign out</button>
</kin-sidenav>

<button kinButton variant="outlined" [attr.aria-expanded]="startOpen()" (click)="startOpen.set(true)">Open from start</button>
<button kinButton variant="outlined" [attr.aria-expanded]="endOpen()" (click)="endOpen.set(true)">Open from end, floating</button>`;

  routerCode = `<kin-sidenav-layout>
  <kin-sidenav label="Main" mode="side" collapsible="none">
    <a
      kinSidenavItem
      icon="side_navigation"
      routerLink="/components/sidenav"
      routerLinkActive
      ariaCurrentWhenActive="page"
    >Sidenav</a>
    <a
      kinSidenavItem
      icon="right_panel_open"
      routerLink="/components/drawer"
      routerLinkActive
      ariaCurrentWhenActive="page"
    >Drawer</a>
    <a
      kinSidenavItem
      icon="menu_open"
      routerLink="/components/menu"
      routerLinkActive
      ariaCurrentWhenActive="page"
    >Menu</a>
  </kin-sidenav>
</kin-sidenav-layout>`;

  stylingCode = `/* A narrower sidenav below a 4rem top bar */
.app-shell {
  --kin-sidenav-width: 14rem;
  --kin-sidenav-height: calc(100dvh - 4rem);
  --kin-sidenav-background: var(--kin-color-surface-muted);
}`;
}
