# Breadcrumb

The path from the top of the site to the current page. Use it on pages three or more levels deep. To
switch between views on the same level, use Tabs.

```ts
import {
  BreadcrumbComponent,
  BreadcrumbItem,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbSeparatorDirective,
} from '@thehoperitual/ui/breadcrumb';
```

```ts
readonly trail: BreadcrumbItem[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Courses', href: '/courses' },
  { label: 'Fractions' },
];
```

```html
<kin-breadcrumb [items]="trail" />
```

The last item is the current page. It is shown as text, even if it has an `href`.

## `kin-breadcrumb` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` (required) | none | The trail, from the top level to the current page. `T` extends `BreadcrumbItem`. An empty list renders nothing. |
| `separator` | `string` | `''` | Text between crumbs, such as `/`. Empty shows a chevron. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Text size. |
| `ariaLabel` | `string` | `'Breadcrumb'` | Name of the navigation landmark. |

## `BreadcrumbItem`

| Field | Type | Description |
| --- | --- | --- |
| `label` | `string` | Text of the crumb. |
| `href` | `string` (optional) | Where it links to. Without it the crumb is plain text. |
| `icon` | `string` (optional) | Material Symbols name shown before the label. |

## Custom separator

```html
<kin-breadcrumb [items]="trail" separator="/" />

<kin-breadcrumb [items]="trail">
  <ng-template kinBreadcrumbSeparator><kin-icon>arrow_forward</kin-icon></ng-template>
</kin-breadcrumb>
```

The template wins when both are set. Only the built-in chevron flips in right-to-left layouts.

## Custom items and the Angular router

A built-in crumb is a plain `href`, which loads the page again. To use the router, draw the crumbs
yourself. `kinBreadcrumbLink` keeps the built-in look.

```html
<kin-breadcrumb [items]="trail">
  <ng-template [kinBreadcrumbItem]="trail" let-item let-last="last">
    <a kinBreadcrumbLink [routerLink]="item.href" [current]="last">{{ item.label }}</a>
  </ng-template>
</kin-breadcrumb>
```

Binding the items to `kinBreadcrumbItem` is optional. It gives `item` the type of your own items, so
fields you added are checked.

| Template variable | Type | Description |
| --- | --- | --- |
| `let-item` | `T` | The item. |
| `let-index="index"` | `number` | Position, from 0. |
| `let-first="first"` | `boolean` | True for the first crumb. |
| `let-last="last"` | `boolean` | True for the current page. |

`kinBreadcrumbLink` goes on an `a`, a `button` or a `span`, and has one input:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `current` | `boolean` | `false` | Marks the current page with `aria-current="page"` and the current page style. |

## Accessibility

- Renders a `nav` landmark with an ordered list, so a screen reader announces its name and how many
  levels there are.
- The current page has `aria-current="page"`. In an item template, set `current` on the last crumb.
- Separators are hidden from screen readers, templates included. Keep links and buttons out of them.
- Tab moves between links and Enter follows one. Focus is a 3px solid ring.
- A crumb that shows only an icon needs a name: `<kin-icon label="Home">home</kin-icon>`.
- Long trails wrap. Nothing is cut off.

## Styling

Override `--kin-breadcrumb-*` tokens on `:root` or on the breadcrumb. See the docs page for the list.
