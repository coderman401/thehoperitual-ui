# Accordion

Use an accordion to group related content under headings that readers can expand.

```ts
import {
  KinAccordionComponent,
  KinAccordionPanelComponent,
  KinAccordionTriggerComponent,
} from '@thehoperitual/ui/accordion';
```

Add all three components to your standalone component's `imports`. The accordion uses the library theme and the existing Angular Aria peer dependency.

```html
<kin-accordion [multiExpandable]="false">
  <h3>
    <button kin-accordion-trigger [panel]="delivery">Delivery options</button>
  </h3>
  <kin-accordion-panel #delivery="ngAccordionPanel">
    <p>Standard and express delivery are available at checkout.</p>
  </kin-accordion-panel>

  <h3>
    <button kin-accordion-trigger [panel]="returns">Returns</button>
  </h3>
  <kin-accordion-panel #returns="ngAccordionPanel">
    <p>Start a return from your order history within 30 days of delivery.</p>
  </kin-accordion-panel>
</kin-accordion>
```

## Variants and styling

Use `variant="outlined"` for a flat border or `variant="elevated"` for the thicker bottom edge used by Card. Both variants use the existing Card surface, border, and radius tokens. Scope overrides to a class on the accordion.

```css
.tracking-accordion {
  --kin-card-background: var(--kin-color-surface-container-low);
  --kin-card-background-hover: var(--kin-color-surface-container-high);
}
```

## Custom header

Pass an Angular template to `[headerTemplate]` on the trigger. The template receives `expanded` and renders inside the native button before the disclosure chevron.

```html
<ng-template #deliveryHeader let-expanded="expanded">
  <strong>Delivery options</strong>
  <span aria-hidden="true">{{ expanded ? 'Hide details' : 'Show details' }}</span>
</ng-template>

<h3>
  <button kin-accordion-trigger [panel]="delivery" [headerTemplate]="deliveryHeader"></button>
</h3>
```

Keep the template content suitable for a button. Place links and other controls inside the panel.

## API

| Component                       | Input or output   | Default      | Behavior                                                                         |
| ------------------------------- | ----------------- | ------------ | -------------------------------------------------------------------------------- |
| `kin-accordion`                 | `variant`         | `'outlined'` | Applies the outlined or elevated Card surface.                                   |
| `kin-accordion`                 | `multiExpandable` | `true`       | Allows multiple panels to stay open. Set to false for one-at-a-time interaction. |
| `kin-accordion`                 | `disabled`        | `false`      | Disables all triggers in the group.                                              |
| `kin-accordion`                 | `softDisabled`    | `true`       | Keeps disabled triggers keyboard-focusable. Set to false to skip them.           |
| `kin-accordion`                 | `wrap`            | `false`      | Wraps arrow-key navigation at either end.                                        |
| `button[kin-accordion-trigger]` | `panel`           | Required     | References the matching panel through its `ngAccordionPanel` export.             |
| `button[kin-accordion-trigger]` | `headerTemplate`  | `undefined`  | Renders an optional `TemplateRef<AccordionHeaderContext>` inside the trigger.    |
| `button[kin-accordion-trigger]` | `expanded`        | `false`      | Sets the open state. Supports `[(expanded)]`.                                    |
| `button[kin-accordion-trigger]` | `expandedChange`  |              | Emits the new open state on accordion interaction.                               |
| `button[kin-accordion-trigger]` | `disabled`        | `false`      | Disables this trigger.                                                           |
| Trigger and panel               | `id`              | Generated    | Overrides the unique ID used for the ARIA association.                           |

## Content and accessibility

- Place each native trigger button in a heading at the appropriate level. Place the corresponding panel directly after the heading. The button projects its label and the panel projects its content.
- Tab reaches available triggers and controls in open panels. Use Up, Down, Home, and End between triggers. Enter and Space toggle the focused trigger.
- Closed panels retain their content and exclude it from keyboard focus and the accessibility tree.
- When setting expansion state from outside the accordion in single-panel mode, keep at most one bound state true.
