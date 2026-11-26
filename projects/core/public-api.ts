/**
 * Kinetic UI — Root entry point.
 *
 * ⚠️  Do NOT add component exports here.
 * Each component is its own secondary entry point for perfect tree-shaking:
 *
 *   import { ButtonComponent }   from '@kinetic-ui/core/button';
 *   import { CheckboxComponent } from '@kinetic-ui/core/checkbox';
 *   import { KinTabsComponent }  from '@kinetic-ui/core/tabs';
 *   ...
 *
 * Only shared infrastructure (base classes, tokens) may be exported from here.
 */
export * from '@kinetic-ui/core/core';
