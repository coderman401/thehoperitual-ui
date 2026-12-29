import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import {
  BreadcrumbComponent,
  BreadcrumbItem,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbSeparatorDirective,
} from '@thehoperitual/ui/breadcrumb';
import { IconComponent } from '@thehoperitual/ui/icon';
import { MenuComponent, MenuItemComponent, MenuTriggerDirective } from '@thehoperitual/ui/menu';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

interface PageCrumb extends BreadcrumbItem {
  isNew?: boolean;
}

interface CollapsibleCrumb extends BreadcrumbItem {
  levels?: BreadcrumbItem[];
}

@Component({
  selector: 'doc-breadcrumb',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    DocCssTokenTableComponent,
    BreadcrumbComponent,
    BreadcrumbItemDirective,
    BreadcrumbLinkDirective,
    BreadcrumbSeparatorDirective,
    BadgeComponent,
    IconComponent,
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    RouterLink,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './breadcrumb-doc.html',
})
export class BreadcrumbDocComponent {
  readonly activeTab = signal('overview');

  // Live demos. The links go to real pages of these docs.
  readonly trail: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Theming', href: '/theming' },
    { label: 'Theme Builder' },
  ];

  readonly iconTrail: BreadcrumbItem[] = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Theming', href: '/theming', icon: 'palette' },
    { label: 'Theme Builder', icon: 'colorize' },
  ];

  readonly pageTrail: PageCrumb[] = [
    { label: 'Home', href: '/' },
    { label: 'Theming', href: '/theming' },
    { label: 'Theme Builder', href: '/theme-builder', isNew: true },
  ];

  readonly collapsedTrail: CollapsibleCrumb[] = [
    { label: 'Home', href: '/' },
    {
      label: 'Show hidden levels',
      levels: [
        { label: 'Theming', href: '/theming' },
        { label: 'Theme Builder', href: '/theme-builder' },
      ],
    },
    { label: 'Accent colours' },
  ];

  readonly longTrail: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Theming', href: '/theming' },
    { label: 'Theme Builder', href: '/theme-builder' },
    { label: 'Feedback and accent colours for light and dark mode' },
  ];

  inputs: ApiProperty[] = [
    { name: 'items', type: 'readonly T[]', default: 'required', description: 'The trail, from the top level to the current page. T extends BreadcrumbItem. An empty list renders nothing.' },
    { name: 'separator', type: 'string', default: "''", description: 'Text between crumbs, such as /. Empty shows a chevron.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Text size.' },
    { name: 'ariaLabel', type: 'string', default: "'Breadcrumb'", description: 'Name of the navigation landmark.' },
  ];

  itemFields: ApiProperty[] = [
    { name: 'label', type: 'string', default: 'required', description: 'Text of the crumb.' },
    { name: 'href', type: 'string', default: 'undefined', description: 'Where the crumb links to. Without it the crumb is plain text. Ignored on the last item.' },
    { name: 'icon', type: 'string', default: 'undefined', description: 'Material Symbols name shown before the label.' },
  ];

  templates: ApiProperty[] = [
    { name: 'kinBreadcrumbItem', type: "readonly T[] | ''", default: "''", description: 'On an ng-template: draws every crumb. Bind the items to it to type let-item with your own fields.' },
    { name: 'kinBreadcrumbSeparator', type: 'none', default: 'none', description: 'On an ng-template: draws the mark between crumbs. Wins over the separator input.' },
  ];

  itemContext: ApiProperty[] = [
    { name: 'let-item', type: 'T', default: 'none', description: 'The item to draw.' },
    { name: 'let-index="index"', type: 'number', default: 'none', description: 'Position in the trail, from 0.' },
    { name: 'let-first="first"', type: 'boolean', default: 'none', description: 'True for the first crumb.' },
    { name: 'let-last="last"', type: 'boolean', default: 'none', description: 'True for the current page.' },
  ];

  linkInputs: ApiProperty[] = [
    { name: 'current', type: 'boolean', default: 'false', description: 'On an a, button or span with kinBreadcrumbLink: marks the current page with aria-current="page" and the current page style.' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-breadcrumb-gap', description: 'Space between a crumb and its separator.' },
    { name: '--kin-breadcrumb-color', description: 'Text colour of the crumbs above the current page.' },
    { name: '--kin-breadcrumb-color-current', description: 'Text colour of the current page.' },
    { name: '--kin-breadcrumb-separator-color', description: 'Separator colour.' },
    { name: '--kin-breadcrumb-link-padding', description: 'Space around the text of a crumb, inside its hover fill.' },
    { name: '--kin-breadcrumb-link-border-radius', description: 'Corner radius of the hover fill and the focus ring.' },
    { name: '--kin-breadcrumb-link-color-hover', description: 'Text colour of a link on hover.' },
    { name: '--kin-breadcrumb-link-background-hover', description: 'Fill of a link on hover.' },
    { name: '--kin-breadcrumb-link-background-active', description: 'Fill of a link while pressed.' },
    { name: '--kin-breadcrumb-focus-ring-color', description: 'Focus ring colour.' },
  ];

  basicCode = `readonly trail: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Theming', href: '/theming' },
  { label: 'Theme Builder' },
];

// Template
<kin-breadcrumb [items]="trail" />`;

  iconsCode = `readonly iconTrail: BreadcrumbItem[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Theming', href: '/theming', icon: 'palette' },
  { label: 'Theme Builder', icon: 'colorize' },
];

// Template
<kin-breadcrumb ariaLabel="With icons" [items]="iconTrail" />`;

  separatorCode = `<!-- Text -->
<kin-breadcrumb ariaLabel="Slash separator" separator="/" [items]="trail" />

<!-- Any markup -->
<kin-breadcrumb ariaLabel="Arrow separator" [items]="trail">
  <ng-template kinBreadcrumbSeparator><kin-icon>arrow_forward</kin-icon></ng-template>
</kin-breadcrumb>`;

  itemCode = `<kin-breadcrumb ariaLabel="Router links" [items]="trail">
  <ng-template kinBreadcrumbItem let-item let-first="first" let-last="last">
    @if (last) {
      <span kinBreadcrumbLink current>{{ item.label }}</span>
    } @else {
      <a kinBreadcrumbLink [routerLink]="item.href">
        @if (first) {
          <kin-icon [label]="item.label">home</kin-icon>
        } @else {
          {{ item.label }}
        }
      </a>
    }
  </ng-template>
</kin-breadcrumb>`;

  fieldsCode = `interface PageCrumb extends BreadcrumbItem {
  isNew?: boolean;
}

readonly pageTrail: PageCrumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Theming', href: '/theming' },
  { label: 'Theme Builder', href: '/theme-builder', isNew: true },
];

// Template
<kin-breadcrumb ariaLabel="With a badge" [items]="pageTrail">
  <ng-template [kinBreadcrumbItem]="pageTrail" let-item let-last="last">
    <a kinBreadcrumbLink [routerLink]="item.href" [current]="last">
      {{ item.label }}
      @if (item.isNew) {
        <kin-badge color="primary" size="sm" text="New" />
      }
    </a>
  </ng-template>
  <ng-template kinBreadcrumbSeparator>/</ng-template>
</kin-breadcrumb>`;

  collapsedCode = `interface CollapsibleCrumb extends BreadcrumbItem {
  levels?: BreadcrumbItem[];
}

readonly collapsedTrail: CollapsibleCrumb[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Show hidden levels',
    levels: [
      { label: 'Theming', href: '/theming' },
      { label: 'Theme Builder', href: '/theme-builder' },
    ],
  },
  { label: 'Accent colours' },
];

// Template
<kin-breadcrumb ariaLabel="Collapsed levels" [items]="collapsedTrail">
  <ng-template [kinBreadcrumbItem]="collapsedTrail" let-item let-last="last">
    @if (item.levels) {
      <button kinBreadcrumbLink [kinMenuTriggerFor]="levels">
        <kin-icon [label]="item.label">more_horiz</kin-icon>
      </button>
      <kin-menu #levels="ngMenu" [attr.aria-label]="item.label">
        @for (level of item.levels; track level.href) {
          <a kinMenuItem [value]="level.href" [routerLink]="level.href">{{ level.label }}</a>
        }
      </kin-menu>
    } @else if (last) {
      <span kinBreadcrumbLink current>{{ item.label }}</span>
    } @else {
      <a kinBreadcrumbLink [routerLink]="item.href">{{ item.label }}</a>
    }
  </ng-template>
</kin-breadcrumb>`;

  sizesCode = `<kin-breadcrumb ariaLabel="Small" size="sm" [items]="iconTrail" />
<kin-breadcrumb ariaLabel="Medium" size="md" [items]="iconTrail" />
<kin-breadcrumb ariaLabel="Large" size="lg" [items]="iconTrail" />`;

  longCode = `readonly longTrail: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Theming', href: '/theming' },
  { label: 'Theme Builder', href: '/theme-builder' },
  { label: 'Feedback and accent colours for light and dark mode' },
];

// Template
<kin-breadcrumb ariaLabel="Long trail" [items]="longTrail" />`;

  stylingCode = `/* Coloured links with more room between crumbs */
.course-path {
  --kin-breadcrumb-gap: var(--space-2);
  --kin-breadcrumb-color: var(--kin-color-primary-text);
  --kin-breadcrumb-link-color-hover: var(--kin-color-primary-contrast);
  --kin-breadcrumb-link-background-hover: var(--kin-color-primary-subtle);
}`;
}
