# Changelog

Add a section headed `## <version>` for every release. It becomes the GitHub release note.

## 1.1.0

Two new components, SVG icons, and a few improvements to Spinner and Select.

### New

- **Button Toggle**: a joined row of options with single or multiple selection, in `outlined` and `elevated` variants. Import `ButtonToggleGroupComponent` and `ButtonToggleComponent` from `@thehoperitual/ui/button-toggle`.
- **Slider**: pick a number, or a low and high range, by dragging or with the keyboard. Import `KinSliderComponent` from `@thehoperitual/ui/slider`.
- **Custom SVG icons**: register icons with `KinIconRegistry` and draw them with `<kin-icon svgIcon="name" />`.

Button Toggle and Slider work with `[(ngModel)]`, `[formControl]`, `[formField]` and `[(value)]`.

### Improved

- Spinner `size` accepts a diameter in px as well as the presets, and a new `strokeWidth` input sets the ring width.
- Select has a `size` input (`sm`, `md`, `lg`), and a multiple selection shows the first value and a count of the rest. The active option shows a focus ring only while you use the keyboard.

## 1.0.1

First official release of `@thehoperitual/ui`, a standalone component library for Angular 21.2.

### Components

Accordion, Alert, Avatar, Badge, Block UI, Bottom Sheet, Button, Card, Checkbox, Chip, Confirm Dialog, Dialog, Divider, Dropdown, Icon, Infinite Scroll, Input, List, Pagination, Progress, Radio, Select, Skeleton, Switch, Table, Tabs, Textarea, Toast, Tooltip and Virtual Scroll.

- Standalone, signal-based and ready for zoneless apps.
- Each component has its own entry point, so you import only what you use.

### Theming

- `tokens/tokens.css` provides typography, spacing, motion, shape and component tokens.
- Four preset themes in `tokens/themes/`: `meadow`, `indigo-cyan`, `rose-violet` and `teal-amber`. Add one to your build styles after `tokens.css`.
- Every theme has light and dark values, selected with `data-theme="light"` or `data-theme="dark"`. Light is the default.
- The [Theme Builder](https://thehoperitual-ui.web.app/theme-builder) previews your own colours and shape, and lets you download or copy the result as `theme.css`.

### Tooling

- `ng add @thehoperitual/ui` adds the base tokens. `--add-theme-toggle` also generates a light and dark theme service.
- A developer skill for coding agents ships in `skills/thehoperitual-ui`.
