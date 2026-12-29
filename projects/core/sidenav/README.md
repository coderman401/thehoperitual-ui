# Sidenav

The app's own navigation, often called a sidebar. It sits beside the page on wide screens and slides
over it on small ones. For a temporary panel with other content, use Drawer.

```ts
import {
  SidenavComponent,
  SidenavGroupComponent,
  SidenavItemComponent,
  SidenavLayoutComponent,
} from '@thehoperitual/ui/sidenav';
```

```html
<kin-sidenav-layout>
  <kin-sidenav #nav label="Main" variant="floating" collapsible="icons">
    <div kinSidenavHeader>
      <kin-avatar label="H" size="sm" shape="square" color="primary" />
      <strong>Hope School</strong>
    </div>
    <kin-sidenav-group label="Learn">
      <a kinSidenavItem icon="menu_book" routerLink="/lessons"
         routerLinkActive ariaCurrentWhenActive="page">Lessons</a>
    </kin-sidenav-group>
    <div kinSidenavFooter>
      <a kinSidenavItem icon="settings" routerLink="/settings">Settings</a>
    </div>
  </kin-sidenav>

  <main>
    <button
      kinButton
      variant="icon"
      color="neutral"
      aria-label="Main navigation"
      [attr.aria-expanded]="nav.isExpanded()"
      (click)="nav.toggle()"
    >
      <kin-icon>side_navigation</kin-icon>
    </button>
    …
  </main>
</kin-sidenav-layout>
```

## `kin-sidenav-layout`

Wraps the sidenav and the page. While the sidenav is open over the page, the page is `inert`.

## `kin-sidenav` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` (required) | none | Accessible name of the navigation. |
| `mode` | `'auto' \| 'side' \| 'over'` | `'auto'` | `side` stays beside the page, `over` slides over it, `auto` switches at 56rem. |
| `variant` | `'sidebar' \| 'floating' \| 'inset'` | `'sidebar'` | `sidebar` is flush with the page, `floating` is a detached panel, `inset` frames the page. |
| `collapsible` | `'icons' \| 'offcanvas' \| 'none'` | `'icons'` | What `collapsed` leaves beside the page: the icons, nothing, or everything. |
| `openOnHover` | `boolean` | `false` | Beside the page, expand when the pointer enters and collapse when it leaves. Sets `collapsed`, as a toggle button would. |
| `position` | `'start' \| 'end'` | `'start'` | Side of the page. |
| `opened` | `ModelSignal<boolean>` | `false` | Whether it is open over the page. Goes back to `false` beside the page. |
| `collapsed` | `ModelSignal<boolean>` | `false` | Whether it is collapsed beside the page. |

| Member | Description |
| --- | --- |
| `toggle()` | Open or close it over the page, collapse or expand it beside the page. |
| `isExpanded()` | Whether it is fully shown. Bind `aria-expanded` of the toggle button to it. |
| `isOver()` | Whether it currently slides over the page. |
| `isModal()` | Whether it is open over the page. |
| `isCollapsed()` | Whether it is currently collapsed beside the page. |
| `close()` | Close it over the page. |

Slots: `[kinSidenavHeader]` above the navigation, `[kinSidenavFooter]` below it. In the icon rail only the
first element of the header shows, so start it with a mark 24px wide. Use `kinSidenavItem` in the footer.

## `kin-sidenav-group` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` (required) | none | Heading above the items, and the name of the group. |

## `a[kinSidenavItem]` and `button[kinSidenavItem]` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | `''` | Material Symbols name. Needed if the sidenav collapses to icons. |
| `disabled` | `boolean` | `false` | Take the item out of reach. |

A `kin-badge` inside an item moves to its end, and becomes a dot in the icon rail. An item that opens a
`kin-menu` leaves the sidenav open. The item with `aria-current="page"` is shown as the
current page.

## Accessibility

- Beside the page it is a normal navigation landmark, and never holds focus.
- Over the page it is a `dialog` with the same name. Focus moves to the current page's item and stays in the
  panel. Escape, the backdrop, the Close button or picking an item closes it, and focus returns to what
  opened it.
- While closed over the page, it is out of the tab order.
- Collapsed to icons, items keep their name, and show it in a tooltip on hover and keyboard focus. Off canvas,
  they leave the tab order.
- `openOnHover` works with a mouse or pen only, so always offer a toggle button. It does not collapse while
  keyboard focus or an open menu is in the panel.
- The current page has an outline and bold text, so colour is not the only cue.

## Styling

Override `--kin-sidenav-*` tokens on the layout or a class around it. See the docs page for the list.
