# Icon

Import `IconComponent` from `@thehoperitual/ui/icon` and add it to your component's
`imports`. Load the Material Symbols Rounded font once in your app's HTML head
or self-host it using [Google's Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols).

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&amp;display=block"
/>
```

Find an icon in the [Material Symbols Rounded catalog](https://fonts.google.com/icons?icon.set=Material+Symbols&icon.style=Rounded)
and use its ligature name as the content of `kin-icon`.

```html
<kin-icon>clear</kin-icon>
<kin-icon size="sm" color="secondary">arrow_forward</kin-icon>
<kin-icon color="success" label="Verified">verified</kin-icon>
```

| Input   | Values                                                                               | Default   |
| ------- | ------------------------------------------------------------------------------------ | --------- |
| `size`  | `sm` (20px), `md` (24px), `lg` (32px), `xl` (48px) at a 16px root font size          | `md`      |
| `color` | `inherit`, `primary`, `secondary`, `neutral`, `success`, `warning`, `danger`, `info` | `inherit` |
| `label` | Accessible name for a standalone icon                                                | Empty     |

| `svgIcon` | Name of an icon added to `KinIconRegistry`, as `name` or `namespace:name`            | Empty     |

## Custom SVG icons

Register your own SVG icons once, then draw them with `svgIcon`. They follow `size` and `color`
when the SVG does not set its own `fill`.

```ts
import { KinIconRegistry } from '@thehoperitual/ui/icon';

inject(KinIconRegistry)
  .addSvgIcon('heart', '/icons/heart.svg') // fetched the first time it is drawn
  .addSvgIconLiteral('rocket', '<svg viewBox="0 0 24 24">…</svg>')
  .addSvgIconInNamespace('brand', 'leaf', '/icons/leaf.svg')
  .addSvgIconSet('/icons/shapes.svg'); // one file, many icons, each with an id
```

```html
<kin-icon svgIcon="heart" color="danger" />
<kin-icon svgIcon="brand:leaf" size="lg" />
```

- Use absolute paths or URLs. Files are fetched in the browser, so cross-origin files need CORS.
- Scripts, event handlers and `javascript:` links are removed, but the SVG is drawn inline. Register only icons you trust.
- A missing name is reported through Angular's `ErrorHandler`, and the icon stays empty.
- Server rendering leaves SVG icons empty; they draw in the browser.

Icons are decorative by default. Use `label` when the icon conveys meaning on
its own. Give icon-only buttons and links their own accessible name.
