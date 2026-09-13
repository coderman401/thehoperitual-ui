# Implementation Plan: Tabs Component

## 1. Overview
We will create a highly accessible Tabs component backed by `@angular/aria/tabs`. The architecture embraces the headless UI approach of Angular Aria, giving users full control over tab headers and content projection while we provide the styles, variants, and animations.

## 2. API Design
We will expose the following components and directives:
- `kin-tabs` (wraps `ngTabs`)
- `kin-tab-list` (wraps `ngTabList`): Manages the tab headers and sliding indicator.
  - Inputs: `variant` (`'default'` | `'segmented'`), `size` (`'sm'` | `'md'` | `'lg'`).
- `kin-tab` / `button[kin-tab]` (wraps `ngTab`): The individual tab header. Fully customizable content.
- `kin-tab-panel` (wraps `ngTabPanel`): The container for the tab's content.
- `kinTabContent` (wraps `ngTabContent`): Structural directive to enable lazy-loading (deferrable content) for a specific panel.

### Example Usage
```html
<kin-tabs>
  <!-- Segmented or Default variant -->
  <kin-tab-list variant="segmented" [(selectedTab)]="activeTab">
    <button kin-tab value="profile">
      <span class="material-symbols-rounded">person</span> Profile
    </button>
    <button kin-tab value="settings">Settings</button>
  </kin-tab-list>

  <kin-tab-panel value="profile">
    Profile Content...
  </kin-tab-panel>

  <kin-tab-panel value="settings">
    <!-- Lazy loaded content -->
    <ng-template kinTabContent>
      Settings Content...
    </ng-template>
  </kin-tab-panel>
</kin-tabs>
```

## 3. Styling & Animations
- **CSS-Only Motion**: We will use native CSS transitions and `ResizeObserver` (to track tab widths/offsets) to build a smooth sliding active indicator. No `@angular/animations` will be used.
- **Segmented Variant**: Features a rounded pill-shaped background that slides dynamically behind the active tab.
- **Default Variant**: Features a minimal bottom underline that slides left and right underneath the active tab.
- **Panel Animation**: A subtle fade and slide-in effect when a tab panel becomes visible.

## 4. Accessibility
Since this leverages `@angular/aria/tabs`, the component inherently supports:
- Automatic `role="tablist"`, `role="tab"`, and `role="tabpanel"` generation.
- Full keyboard navigation (Arrow keys to switch tabs, Space/Enter to activate).
- Focus management (`roving` tabindex or `activedescendant`).
- `aria-selected` and `aria-controls` linkage between tabs and panels.

## 5. Work Breakdown
1. Create `projects/core/tabs/tabs.ts` housing the components/hostDirectives.
2. Create `tabs.scss` for variants and motion styling.
3. Update `public-api.ts`.
4. Create a demo page `projects/docs/src/app/pages/tabs/tabs-doc.html|ts` displaying default, segmented, and lazy-loaded variants.

## Questions for User
- The proposed API requires using `button[kin-tab]` or `<kin-tab>` explicitly inside `<kin-tab-list>`. This deviates slightly from Material's approach (where headers are generated automatically from `<mat-tab>`), but gives you absolute 100% control over the header markup (custom icons, badges, arbitrary HTML). Does this API structure look good to you?
