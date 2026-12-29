# Menu, Drawer and Sidenav: design plan

Status: Menu (basic and nested), Drawer and Sidenav are approved and built.

## Goal

Add the missing navigation and action surfaces to the library, so an app can build its page shell,
its side panels and its action menus without hand-written focus handling.

The docs app shows the need: `projects/docs/src/app/app.ts` and `layout/sidebar.scss` hand-write a
sidebar that becomes a drawer on small screens, with its own Escape handling, focus return and
backdrop.

## What gets built

Three entry points. "Side Drawer / Side Nav / Sidebar" covers two different jobs, so it becomes two
components.

| Entry point | Job | Example |
| --- | --- | --- |
| `@thehoperitual/ui/menu` | A list of actions opened from a button or from another menu item | Rename, Share, Delete |
| `@thehoperitual/ui/drawer` | A temporary panel over the page, holding any content | Filters, lesson details, a cart |
| `@thehoperitual/ui/sidenav` | The page's own navigation, always there on wide screens | App sidebar |

"Sidebar" is not a third component. It is what `sidenav` renders, and the doc page says so.

How they differ from what exists:

- **Dropdown** stays the choice for free-form content attached to a button. Menu is only for actions.
- **Bottom Sheet** stays the choice for a panel from the bottom. Drawer opens from the start or end side.

## Decided: Menu uses Angular Aria, in two releases

| Release | Menu parts |
| --- | --- |
| This release (Angular 21) | Basic menu, nested menu |
| Angular 22 release | Context menu, radio and checkbox items |

Menu follows the rule in `AGENTS.md` and `DESIGN.md` section 9. An earlier draft recommended CDK's
menu because Aria seemed to lack a context menu. That was wrong: the
[Aria guide](https://angular.dev/guide/aria/menu#context-menu) shows one, and it worked in a test on
the installed 21.2.14.

Radio and checkbox items fit Angular 22 better. There, `ngMenuItem` has a `role` input that accepts
`menuitemradio` and `menuitemcheckbox`. In 21.2.14 every item is fixed to `menuitem`.

Approaches considered: Aria (chosen), CDK's menu (needs a rule exception), and a mix of the two (two
engines behind one component).

A throwaway build on 21.2.14 covered keyboard use, type to find, three nested levels, opening on
hover, focus return and a 375px screen. It showed three things to build in:

- A nested menu must sit inside its parent menu in the page, not in a separate overlay container.
  Aria closes a menu when focus leaves its element. Use the CDK overlay's
  `withPopoverLocation({ type: 'parent', element })`.
- Type to find works only when each item sets Aria's `searchTerm`. Fill it from the label.
- `usePopover` and positioning come from the CDK overlay, so no positioning code is hand-written.

## 1. Menu

**Kind:** floating surface. **Native element:** `<button>` or `<a>` for each item.
**Nearest component:** Select panel for the surface, Dropdown for the trigger.

```text
 [ Options ▾ ]
 ┌──────────────────────────┐
 │ ✎  Rename             F2 │
 │ ⧉  Duplicate             │
 │ ➦  Share               › │──┌──────────────────┐
 │ ──────────────────────── │  │ Copy link        │
 │ 🗑  Delete               │  │ Send by email    │
 └══════════════════════════┘  └══════════════════┘
                               solid bottom edge, no shadow
```

```html
<button kinButton [kinMenuTriggerFor]="actions">Options</button>

<kin-menu #actions="ngMenu" aria-label="Lesson actions" (itemSelected)="run($event)">
  <button kinMenuItem value="rename" icon="edit" shortcut="F2">Rename</button>
  <button kinMenuItem value="duplicate" icon="content_copy">Duplicate</button>
  <button kinMenuItem value="share" icon="share" [submenu]="share">Share</button>
  <kin-divider />
  <button kinMenuItem value="delete" icon="delete" color="danger">Delete</button>
</kin-menu>

<kin-menu #share="ngMenu" aria-label="Share">
  <button kinMenuItem value="copy-link">Copy link</button>
  <button kinMenuItem value="email">Send by email</button>
</kin-menu>
```

### API

| Part | Inputs and outputs |
| --- | --- |
| `[kinMenuTriggerFor]` | the menu to open; `disabled` |
| `kin-menu` | `position`: `bottom-start` (default), `bottom-end`, `top-start`, `top-end`; `size`: `sm`, `md` (default), `lg`; `disabled`; `itemSelected` |
| `[kinMenuItem]` | `value` (required), `submenu`, `icon`, `shortcut` (display only), `color`: `neutral` (default) or `danger`, `disabled` |
| `kin-menu-group` | `label` |

- `itemSelected` on the first menu also reports choices made in its nested menus, so one handler
  covers the whole menu. Values must be unique across it.
- A nested menu is another `kin-menu` passed to an item's `submenu`. There is no separate component.

### Look and motion

- Surface: `--kin-floating-border` with `--kin-floating-edge` underneath. Items are flat, because the
  pressable edge belongs to the button that opened the menu.
- Active item: `--kin-color-surface-hover` plus the focus ring when the keyboard is in use.
  Danger item: `--kin-color-danger-text`, with `--kin-color-danger-subtle` when active.
- Opens in `--duration-base` from the corner nearest its trigger. Moving between nested menus is
  instant, so a menu never lags behind the pointer. Reduced motion: no movement.
- Items are at least 24px tall at `sm`. Long labels wrap; the menu scrolls inside the screen.

### Keyboard and screen readers

| Key | Result |
| --- | --- |
| Enter, Space, Down on the trigger | Opens, first item focused |
| Up on the trigger | Opens, last item focused |
| Up, Down, Home, End | Moves between items and wraps |
| Letters | Jumps to the matching item |
| Right / Left | Opens / closes a nested menu (swapped in right-to-left) |
| Escape | Closes every level and returns focus to the trigger |

Disabled items can be focused but not chosen, so screen reader users still find them. This is Aria's
default.

### For the Angular 22 release

- `[kinContextMenuTriggerFor]`, using the same `kin-menu`. Aria opens a context menu through a hidden
  trigger, which cannot take focus back, so our directive must return focus to the area that was
  right-clicked. It must also move the menu when someone right-clicks a second spot.
- Radio and checkbox items through Aria's `role` input, with our own `aria-checked` and a visible mark.
- The doc page must say that a context menu is never the only way to reach an action.

## 2. Drawer

**Kind:** floating surface. **Native element:** CDK Dialog container (`role="dialog"`).
**Nearest component:** Bottom Sheet; copy its service, ref, tokens and slots structure.

```text
 ┌───────────────────────┬──────────────┐
 │ page, dimmed          │ Filters    ✕ │
 │                       │              │
 │                       │ content      │
 │                       │ scrolls      │
 │                       │              │
 │                       │ Clear  Apply │
 └───────────────────────┴──────────────┘
```

```ts
const ref = inject(KinDrawer).open(FiltersComponent, {
  side: 'end',
  size: 'md',
  ariaLabelledBy: 'filters-title',
  data: { subject: 'Maths' },
});
ref.afterClosed().subscribe((result) => this.applyFilters(result));
```

| Option | Values |
| --- | --- |
| `side` | `end` (default), `start`. Logical, so right-to-left works |
| `size` | `sm`, `md` (default), `lg`, `fullscreen` |
| `data`, `ariaLabel`, `ariaLabelledBy` | As in Dialog |
| `hasBackdrop`, `disableClose`, `closeOnEsc`, `panelClass` | As in Bottom Sheet |

Slots: `kin-drawer-header` (with `showCloseIcon`), `kin-drawer-content`, `kin-drawer-actions`, and
the `[kinDrawerClose]` directive.

- Sits flush with the screen edge: hairline border on the inner side, rounded inner corners, no
  bottom edge. Bottom Sheet drops its flush edge the same way.
- Slides in over `--duration-slow`. Reduced motion: appears in place.
- Header and actions stay put while the content scrolls. Never wider than the screen; below 30rem
  every size becomes full width.
- Focus is trapped, Escape and backdrop close it, focus returns to what opened it.

## 3. Sidenav

**Kind:** static surface on wide screens, floating surface on small ones.
**Native element:** `<nav>`, labelled groups, and `<a>` or `<button>` items. (Not `<ul>`: Angular
cannot wrap each projected link in its own `<li>`.)
**Nearest component:** the docs app's own sidebar.

```text
 expanded                    collapsed           small screen
 ┌──────────────┬────────┐   ┌────┬──────────┐   ┌──────────────┬──┐
 │ H  Hope      │        │   │ H  │          │   │ H  Hope    ✕ │░░│
 │ Learn        │ page   │   │    │ page     │   │ Learn        │░░│
 │ ▣ Lessons    │        │   │ ▣  │          │   │ ▣ Lessons    │░░│
 │ ▢ Practice 3 │        │   │ ▢  │          │   │ ▢ Practice 3 │░░│
 │ ──────────── │        │   │ ── │          │   │ ──────────── │░░│
 │ ⚙ Settings   │        │   │ ⚙  │          │   │ ⚙ Settings   │░░│
 └──────────────┴────────┘   └────┴──────────┘   └──────────────┴──┘
```

```html
<kin-sidenav-layout>
  <kin-sidenav label="Main" [(opened)]="navOpen" [(collapsed)]="compact">
    <div kinSidenavHeader>Hope</div>
    <kin-sidenav-group label="Learn">
      <a kinSidenavItem icon="menu_book" routerLink="/lessons"
         routerLinkActive ariaCurrentWhenActive="page">Lessons</a>
    </kin-sidenav-group>
    <div kinSidenavFooter>…</div>
  </kin-sidenav>
  <main>…</main>
</kin-sidenav-layout>
```

| Part | Inputs |
| --- | --- |
| `kin-sidenav` | `label` (required), `opened` (two-way), `collapsed` (two-way), `variant`: `sidebar` (default), `floating`, `inset`; `collapsible`: `icons` (default), `offcanvas`, `none`; `openOnHover`; `mode`: `auto` (default), `side`, `over`; `position`: `start` (default), `end` |
| `kin-sidenav-group` | `label` |
| `[kinSidenavItem]` | `icon`, `disabled`; a badge can be placed inside |

- The current page is styled from `aria-current="page"`. The Angular router sets that attribute, so
  the library does not depend on `@angular/router`.
- `auto` switches at 56rem, the docs app's breakpoint, using CSS. Prerendered pages are right on
  first paint, with no jump.
- Current item: `--kin-color-primary-subtle`, bold text and an outline, so it does not rely on
  colour alone.
- Collapsed to icons: labels fade but stay as the accessible name, and show through `kinTooltip`. No icon
  moves, so nothing shifts under the pointer when the rail opens on hover.
- `openOnHover` sets `collapsed` as the pointer enters and leaves, so it looks the same as using the toggle
  button. It waits while keyboard focus or an open menu is in the panel. Touch is ignored.
- `side` is a navigation landmark and never traps focus. `over` traps focus, makes the page inert,
  closes on Escape, backdrop or choosing an item, and returns focus. While closed, it is out of the
  tab order.

Left out of the first version: expandable sub-sections, drag to resize, and an action menu bar (File,
Edit, View).

## Tokens

All in the `derived-tokens` mixin in `tokens/_derived.scss`, pointing at existing global tokens:

- `--kin-menu-*`: background, border-color, border-radius, padding, min-width, max-width,
  item-padding, item-color, item-background-active, item-border-radius, shortcut-color.
- `--kin-drawer-*`: background, color, border-radius, width-sm, width-md, width-lg, enter-duration,
  exit-duration.
- `--kin-sidenav-*`: background, border-color, width, width-collapsed, item-padding, item-color,
  item-background-hover, item-background-active, item-color-active, item-border-color-active, gap,
  border-radius, inset-background, page-background.

`--sidebar-width` already exists in `_variables.scss`; `--kin-sidenav-width` defaults to it.

## Order of work

Each step ends finished: component, spec, README, doc page, registration (`DESIGN.md` section 11) and
all six checks (section 12).

1. **Menu.** Basic menu, items and groups, then nested menus.
2. **Drawer.** Close to Bottom Sheet, so mostly known ground.
3. **Sidenav.** Last, because its small-screen mode shares Drawer's look and tokens.

Doc pages: Menu and Drawer under Overlays, Sidenav under Navigation. The Menu page has a section
each for basic and nested menus.

Tests beyond the standard list:

- Menu: every key in the table, focus return, a nested menu at 375px wide, right-to-left, opening
  near each screen edge.
- Drawer: focus trap and return, `disableClose`, both sides, long content.
- Sidenav: tab order while closed, crossing 56rem while open, names while collapsed, prerendered
  output.

## Risks

| Risk | Plan |
| --- | --- |
| A closed menu leaves the page at once, so a closing animation may be cut off | Test it first. If it is cut off, menus close instantly |
| Angular Aria is in developer preview on 21, so its API can change | Keep Aria inside our parts as host directives, and recheck at the Angular 22 upgrade |
| Consumers write `#actions="ngMenu"`, which shows Aria's name | Say so in the docs. A `kinMenu` name would mean binding `actions.menu` instead |

## Done when

- All three pass axe in light and dark, and in all four colour presets.
- Every example works with the keyboard alone.
- No sideways scroll at 375px, and no movement with reduced motion on.
- No new npm dependency.

An optional last step is moving the docs app onto `kin-sidenav`, which would replace its hand-written
drawer code and test the component on a real page.
