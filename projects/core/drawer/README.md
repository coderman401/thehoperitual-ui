# Drawer

A temporary panel that slides in from the side of the screen, over the page. Use it for filters,
details or a short form. For the app's own navigation, use Sidenav. For a panel from the bottom, use
Bottom Sheet.

```ts
import { KinDrawer, KinDrawerRef, KIN_DRAWER_DATA } from '@thehoperitual/ui/drawer';
```

```ts
@Component({
  imports: [KinDrawerHeaderComponent, KinDrawerContentComponent, KinDrawerActionsComponent, KinDrawerCloseDirective],
  template: `
    <kin-drawer-header [showCloseIcon]="true"><h2 id="filters-title">Filters</h2></kin-drawer-header>
    <kin-drawer-content>…</kin-drawer-content>
    <kin-drawer-actions>
      <button kinButton variant="text" kinDrawerClose>Cancel</button>
      <button kinButton [kinDrawerClose]="'applied'">Apply filters</button>
    </kin-drawer-actions>
  `,
})
export class FiltersDrawer {
  protected readonly data = inject(KIN_DRAWER_DATA);
}
```

```ts
const ref = inject(KinDrawer).open(FiltersDrawer, { ariaLabelledBy: 'filters-title', data: { subject: 'Maths' } });
ref.afterClosed().subscribe((result) => …);
```

## `KinDrawerConfig`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `'start' \| 'end'` | `'end'` | Edge it slides in from. `start` is left in left-to-right pages. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'fullscreen'` | `'md'` | Width. Every size fills the width below 30rem. |
| `data` | `D` | none | Passed to the component through `KIN_DRAWER_DATA`. |
| `ariaLabel` | `string` | none | Accessible name when no heading names the drawer. |
| `ariaLabelledBy` | `string` | none | ID of the heading that names the drawer. |
| `hasBackdrop` | `boolean` | `true` | Dim the page. Without it the page stays clickable, but keyboard and screen reader users still stay in the drawer until it closes. |
| `disableClose` | `boolean` | `false` | Ignore Escape and backdrop clicks. |
| `closeOnEsc` | `boolean` | `true` | Close on Escape. |
| `panelClass` | `string` | none | Class added to the panel. |

## `KinDrawerRef`

| Member | Description |
| --- | --- |
| `close(result?)` | Close the drawer, with an optional result. |
| `afterClosed()` | Observable that emits the result once, then completes. |

## Parts

| Part | Description |
| --- | --- |
| `kin-drawer-header` | Title row. Set `[showCloseIcon]="true"` for a Close button. |
| `kin-drawer-content` | The part that scrolls. |
| `kin-drawer-actions` | Buttons that stay at the bottom. |
| `[kinDrawerClose]` | Closes the drawer on click, with its value as the result. |

## Accessibility

- A `dialog` that traps focus and hides the page from screen readers. Give it `ariaLabelledBy` or
  `ariaLabel`.
- Focus starts on the first control. When the drawer closes, focus returns to what opened it.
- Escape closes it, unless `disableClose` or `closeOnEsc: false` is set. Then give people a button.
- If long content holds only text, add `tabindex="0"` to `kin-drawer-content` so it can be scrolled
  with the keyboard in every browser.
- With `prefers-reduced-motion` it appears in place.

## Styling

Override `--kin-drawer-*` tokens on `:root` or on your `panelClass`. See the docs page for the list.
