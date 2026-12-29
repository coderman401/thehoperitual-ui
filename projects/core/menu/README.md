# Menu

A list of actions that opens from a button. Items can open a nested menu. For free-form content in a
popover, use Dropdown. To pick a value in a form, use Select.

```ts
import {
  MenuComponent,
  MenuGroupComponent,
  MenuItemComponent,
  MenuTriggerDirective,
} from '@thehoperitual/ui/menu';
```

```html
<button kinButton [kinMenuTriggerFor]="actions">Options</button>

<kin-menu #actions="ngMenu" aria-label="Lesson actions" (itemSelected)="run($event)">
  <button kinMenuItem value="rename" icon="edit" shortcut="F2">Rename</button>
  <button kinMenuItem value="share" icon="share" [submenu]="share">Share</button>
  <kin-divider />
  <button kinMenuItem value="delete" icon="delete" color="danger">Delete</button>
</kin-menu>

<kin-menu #share="ngMenu" aria-label="Share">
  <button kinMenuItem value="copy-link">Copy link</button>
  <button kinMenuItem value="email">Send by email</button>
</kin-menu>
```

`ngMenu` is the name Angular Aria gives the menu. The trigger and `submenu` both need that reference.
Several buttons can open the same menu.

## `button[kinMenuTriggerFor]` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `kinMenuTriggerFor` | `Menu` | none | The menu to open, from `#name="ngMenu"`. |
| `disabled` | `boolean` | `false` | Disable the button. |

## `kin-menu` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | Preferred corner of the trigger. Flips when there is no room. Nested menus open beside their item. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Item height and text size. A nested menu follows its parent unless it sets `sm` or `lg`. |
| `disabled` | `boolean` | `false` | Disable every item. |
| `id` | `string` | generated | Id of the menu element. |

## `kin-menu` outputs

| Output | Type | Description |
| --- | --- | --- |
| `itemSelected` | `unknown` | The `value` of the chosen item. The root menu also reports nested choices, so listen there and keep values unique. |

## `button[kinMenuItem]` and `a[kinMenuItem]` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `unknown` (required) | none | What `itemSelected` reports. |
| `submenu` | `Menu` | none | A nested menu to open, from `#name="ngMenu"`. |
| `icon` | `string` | `''` | Material Symbols name shown before the label. |
| `shortcut` | `string` | `''` | Shortcut shown after the label. Display only: your app handles the keys. |
| `color` | `'neutral' \| 'danger'` | `'neutral'` | Use `danger` for an action that deletes or cannot be undone. |
| `disabled` | `boolean` | `false` | The item can take focus but cannot be chosen. |
| `id` | `string` | generated | Id of the item element. |

## `kin-menu-group` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` (required) | none | Heading above the items, and the name of the group. |

## Accessibility

- Built on Angular Aria's menu pattern: `menu`, `menuitem`, `aria-haspopup` and `aria-expanded` are
  set for you. Give each `kin-menu` an `aria-label`.
- Enter, Space or Down opens the menu on the first item, and Up opens it on the last. Up, Down, Home
  and End move and wrap. Typing finds an item by its label.
- Right opens a nested menu and Left closes it, swapped in right-to-left layouts.
- Escape closes every level and returns focus to the trigger. Tab closes the menu.
- Focus is a 3px solid ring inside the item.
- The opening motion stops with `prefers-reduced-motion`.

## Styling

Override `--kin-menu-*` tokens on `:root` or on the menu. See the docs page for the full list.
