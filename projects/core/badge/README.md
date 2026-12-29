# Badge

Small non-interactive labels for status, counts, and categories. Comes with a companion `BadgeDirective` that auto-positions a badge at any corner of any element — no manual CSS required.

## Import

```typescript
import { BadgeComponent, BadgeDirective } from '@thehoperitual/ui/badge';

@Component({
  imports: [BadgeComponent, BadgeDirective],
})
export class MyComponent {}
```

---

## `BadgeComponent`

### Basic Usage

```html
<kin-badge text="New"></kin-badge>
<kin-badge color="primary"   text="Active"></kin-badge>
<kin-badge color="success"   text="Completed"></kin-badge>
<kin-badge color="warning"   text="Pending"></kin-badge>
<kin-badge color="danger"    text="Failed"></kin-badge>
```

### Colors

```html
<kin-badge color="neutral"   text="Neutral"></kin-badge>
<kin-badge color="primary"   text="Primary"></kin-badge>
<kin-badge color="secondary" text="Secondary"></kin-badge>
<kin-badge color="success"   text="Success"></kin-badge>
<kin-badge color="warning"   text="Warning"></kin-badge>
<kin-badge color="danger"    text="Danger"></kin-badge>
```

### Shapes

```html
<!-- Pill (default) -->
<kin-badge color="primary" text="New"></kin-badge>

<!-- Rectangular -->
<kin-badge color="success" [rounded]="false" text="Completed"></kin-badge>
```

### Sizes

```html
<kin-badge color="danger"    size="sm" text="2"></kin-badge>   <!-- 16px -->
<kin-badge color="primary"   size="md" text="4"></kin-badge>   <!-- 24px (default) -->
<kin-badge color="success"   size="lg" text="10"></kin-badge>  <!-- 32px -->
<kin-badge color="secondary" size="xl" text="99+"></kin-badge> <!-- 40px -->
```

### Tag

A light tint of the color with darker text, for categories and labels that repeat across a page.

```html
<kin-badge [tag]="true" color="primary" text="Reading"></kin-badge>
<kin-badge [tag]="true" color="warning" [rounded]="false" text="Due soon"></kin-badge>
```

### Icon

Pass a Material Symbols name to show it before the text. A badge with an icon always uses the tag colors, so `tag` is not needed as well.

```html
<kin-badge icon="check_circle" color="success" text="Completed"></kin-badge>
<kin-badge icon="error" color="danger" size="lg" text="Overdue"></kin-badge>
```

### API — Inputs

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `''` | The label displayed inside the badge. |
| `color` | `'neutral' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Semantic color. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Controls height, min-width, and font-size. |
| `rounded` | `boolean` | `true` | Pill shape when true; rectangular when false. |
| `notification` | `boolean` | `false` | Fixed height and min-width, for notification counts. |
| `tag` | `boolean` | `false` | Light tint of the color with darker text instead of the solid fill. |
| `icon` | `string \| null` | `null` | Material Symbols name shown before the text. Always uses the tag colors. |

---

## `BadgeDirective`

Import `IconComponent` from `@thehoperitual/ui/icon` for the icon examples below.

Apply `kinBadge` to any element to attach a corner-positioned badge without writing any CSS. The directive sets `position: relative` on the host, dynamically creates a `BadgeComponent`, and positions it at the chosen corner using a CSS `transform`.

### Usage

```html
<!-- Default: top-right, danger, sm -->
<span kinBadge text="3" color="danger" size="sm">
  <kin-icon>notifications</kin-icon>
</span>

<!-- Top-left -->
<span kinBadge text="7" color="primary" position="top-left">
  <kin-icon>mail</kin-icon>
</span>

<!-- Bottom-right (e.g. online status indicator) -->
<span kinBadge text="15" color="success" position="bottom-right">
  <kin-icon>account_circle</kin-icon>
</span>
```

### API — Inputs

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `''` | Text shown inside the positioned badge. |
| `color` | `'neutral' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | Semantic color. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'sm'` | Badge size. `sm` suits notification counts. |
| `rounded` | `boolean` | `true` | Pill shape toggle. |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` | Corner to anchor the badge at. |

### How it works

1. The directive adds the `kin-badge-host` CSS class to the host, which sets `position: relative; display: inline-flex`.
2. In `ngOnInit` it calls Angular's `createComponent(BadgeComponent)` and appends the resulting DOM node to the host element.
3. A signal `effect()` in the constructor keeps all inputs in sync reactively — no `ngOnChanges` boilerplate needed.
4. The badge is positioned using `position: absolute` and a `translate(±40%, ±40%)` transform so it always straddles the corner cleanly regardless of badge size.
5. On `ngOnDestroy` the view is detached and the component destroyed — no memory leaks.


## Accessibility
- Applies `role="status"` to the badge host.
- Acts as an `aria-live="polite"` region, ensuring that screen readers gently announce changes in badge text.
- The icon is hidden from screen readers. Always set `text` with it, because a badge with only an icon has nothing to announce.
