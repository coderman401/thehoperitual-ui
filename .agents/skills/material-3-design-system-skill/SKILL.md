---
name: material-3-design-system-skill
description: Skill for converting existing components to follow Material 3 Design Standards.
metadata:
  category: UI
---

# Material 3 Design System Migration Skill

## Purpose

This skill governs the migration and maintenance of a custom Angular UI component library so that its components follow Material Design 3 principles while preserving the library's existing architecture, tokens, public APIs, and customization capabilities.

The goal is NOT to clone Angular Material.

The goal is to make the existing custom component library visually and behaviorally consistent with Material 3 principles.

---

# 1. Core Rules

1. Material 3 is the design reference.
2. Existing project architecture and reusable token infrastructure must be preserved whenever possible.
3. Do not rewrite the library unnecessarily.
4. Do not introduce arbitrary visual values when an existing design token can be used.
5. Do not force every component to use identical values.
6. Component differences must be intentional and explainable through Material 3 component guidance.
7. Prefer token changes over hardcoded component CSS.
8. Preserve existing public APIs unless a change is required for correct M3 behavior.
9. Do not modify unrelated components.
10. Do not copy Angular Material implementation code or internal class structures.
11. Use Angular CDK for complex interaction/accessibility behavior where appropriate instead of rebuilding infrastructure.
12. Accessibility is part of correctness, not an optional enhancement.

---

# 2. Material 3 Principles

Every component must be evaluated against these categories:

- Color
- Typography
- Shape
- Spacing
- Density
- Elevation
- State layers
- Interaction
- Motion
- Iconography
- Accessibility
- Responsive behavior

Material 3 uses role-based design tokens and component-specific tokens. Do not assume one global value must be used everywhere.

Example:

Button radius != Card radius != Dialog radius

This is valid when the values correspond to the intended M3 component roles.

---

# 3. Token Rules

Use this hierarchy whenever possible:

Reference Token
→ System/Semantic Token
→ Component Token
→ Component CSS

Example:

--ui-ref-radius-medium
→ --ui-sys-shape-medium
→ --ui-card-radius
→ border-radius: var(--ui-card-radius)

Do NOT skip directly from component CSS to arbitrary values unless there is no meaningful design-system token.

Do not create a token for every CSS property.

Tokenize meaningful design decisions, not every number.

---

# 4. Color Rules

Components must use semantic color roles.

Prefer concepts such as:

- primary
- on-primary
- primary-container
- on-primary-container
- secondary
- secondary-container
- tertiary
- tertiary-container
- error
- error-container
- surface
- surface-container
- surface-container-low
- surface-container-high
- on-surface
- on-surface-variant
- outline
- outline-variant
- inverse-surface
- inverse-on-surface
- inverse-primary
- scrim
- shadow

Do not randomly select hex colors inside components.

Do not assume primary is appropriate for every interactive component.

Check the intended M3 component color role before selecting the token.

---

# 5. Typography Rules

Use semantic typography roles instead of arbitrary font sizes.

Preferred M3 type scale:

Display:
- display-large
- display-medium
- display-small

Headline:
- headline-large
- headline-medium
- headline-small

Title:
- title-large
- title-medium
- title-small

Body:
- body-large
- body-medium
- body-small

Label:
- label-large
- label-medium
- label-small

When a component requires typography, use the appropriate semantic role instead of inventing a component-specific font size/weight combination.

---

# 6. Shape Rules

Use the project's shape scale.

Typical M3 concepts include:

- none
- extra-small
- small
- medium
- large
- extra-large
- full

Do not normalize all components to one radius.

Determine the correct shape for the specific component.

Example reasoning:

Button:
- commonly uses a highly rounded/full shape

Card:
- typically uses a rounded container shape

Dialog:
- uses a larger container shape

Chip:
- uses a compact rounded shape

The exact value must come from the project's token system.

---

# 7. Elevation Rules

Elevation must communicate hierarchy, not decoration.

Do not add shadows simply because a component "looks better" with them.

Consider:

- surface
- outlined
- filled
- elevated
- overlay/floating

Use the project's elevation tokens.

Do not create arbitrary box-shadow values inside components unless explicitly required.

---

# 8. Spacing Rules

Use the project's spacing scale.

Do not independently invent:

- padding
- margin
- icon gap
- content gap
- section spacing

for every component.

Component spacing should form a consistent rhythm.

Small visual inconsistencies such as 13px in one component and 15px in another should be treated as suspicious unless justified by the component's M3 specification.

---

# 9. Density Rules

Components must support the project's density strategy.

Check:

- height
- minimum touch target
- vertical padding
- horizontal padding
- icon size
- label alignment
- content spacing

Do not reduce dimensions simply to make the component look compact.

Preserve usable touch targets and accessibility.

---

# 10. Interaction State Rules

Every interactive component must explicitly support the appropriate states:

- default
- hover
- focus
- focus-visible
- pressed
- disabled
- selected
- checked
- expanded
- loading
- error
- invalid

Do not implement these states inconsistently between components.

Focus-visible behavior must be clearly visible.

State styling should use semantic tokens where possible.

---

# 11. State Layer Rules

Interactive feedback must be consistent.

Check:

- hover state
- pressed state
- focus state
- selected state

Do not use unrelated opacity values independently in every component.

Use reusable state-layer/token logic where practical.

---

# 12. Component Migration Process

For every component:

### Step 1 — Inspect

Read:

- TypeScript
- template
- SCSS/CSS
- tests
- public API
- existing tokens
- Storybook stories/examples
- related primitives

### Step 2 — Identify Existing Design Decisions

Record:

- dimensions
- radius
- typography
- colors
- shadows
- spacing
- interaction states
- variants
- accessibility behavior

### Step 3 — Compare Against M3

Identify deviations in:

- visual design
- component structure
- state behavior
- interaction
- accessibility

### Step 4 — Map to Existing Tokens

Reuse existing project tokens whenever they represent the required concept.

### Step 5 — Add Missing Tokens

Only add a token when the existing system cannot represent an M3 design decision cleanly.

### Step 6 — Update Component

Modify only the required files.

### Step 7 — Validate

Verify:

- visual consistency
- responsive behavior
- keyboard interaction
- focus behavior
- disabled behavior
- accessibility
- dark theme compatibility
- token usage
- API compatibility

### Step 8 — Document

Record any intentional deviation from M3 and why it exists.

---

# 13. Existing Code Preservation

The migration agent must prefer:

Existing token
→ existing primitive
→ existing utility
→ small component change
→ new token
→ architectural change

in that order.

Do not rewrite a component just because its CSS can be structured differently.

Do not rename public APIs casually.

Do not change selectors unless required.

Do not remove functionality unrelated to the migration.

---

# 14. Accessibility Requirements

Every component must be evaluated for:

- semantic HTML
- ARIA usage
- keyboard interaction
- focus management
- focus-visible state
- disabled behavior
- screen reader behavior
- sufficient contrast
- touch target size
- reduced motion where applicable

For overlays and complex interaction patterns, prefer Angular CDK primitives where appropriate.

---

# 15. Angular Rules

Follow modern Angular patterns already established by the project.

Keep components reusable and independent from application-specific business logic.

Do not introduce application-specific dependencies into the library.

Maintain a clean public API.

Library exports must remain intentional and explicit.

Angular libraries are expected to expose their supported surface through the library public API.

---

# 16. Visual Consistency Rules

When comparing components, look for consistency in:

- optical alignment
- spacing rhythm
- typography
- icon sizing
- border treatment
- shape
- focus treatment
- state transitions
- elevation
- disabled appearance

Do not judge components only by individual appearance.

Judge them as a system.

---

# 17. What the Agent Must NOT Do

Never:

- blindly copy Angular Material source code
- blindly replace every radius with the same value
- blindly replace every shadow with an M3 shadow
- add random CSS values
- redesign unrelated components
- remove public APIs without justification
- introduce unnecessary dependencies
- rewrite the token system unnecessarily
- assume every M3 component must visually match Angular Material pixel-for-pixel
- claim M3 compliance without checking the relevant component specification

---

# 18. Migration Output

After modifying a component, report:

Component:
<name>

Changed:
- ...

M3 alignment:
- ...

Tokens reused:
- ...

Tokens added:
- ...

Intentional deviations:
- ...

Accessibility changes:
- ...

Potential follow-up:
- ...

Do not provide generic statements such as "component updated successfully."

---

# 19. Source of Truth

When a Material 3 rule is uncertain, consult the current Material 3 documentation rather than guessing.

Use Material 3 component guidance as the design reference.

Use Angular documentation for Angular implementation and library architecture.

Use Angular Material only as an implementation/reference example, not as the source code to copy.

Material 3 currently defines component theming around concepts such as color, typography, density, and design-token-based customization. Angular Material's M3 theming also exposes semantic color roles and M3 typography levels.

---

# 20. Final Principle

The agent must optimize for:

CONSISTENCY + CUSTOMIZABILITY + ACCESSIBILITY + MAINTAINABILITY

not simply:

"make it look like Material."
