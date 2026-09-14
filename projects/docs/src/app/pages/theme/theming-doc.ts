import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-theming',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, CodeBlockComponent],
  templateUrl: './theming-doc.html',
})
export class ThemingDocComponent {
  installCode = `npm install @kinetic-ui/core`;

  themeAngularJson = `// angular.json
"styles": [
  "node_modules/@kinetic-ui/core/tokens/themes/indigo-cyan.scss",
  "src/styles.scss"
]`;

  themeScssImport = `// styles.scss
@use '@kinetic-ui/core/tokens/themes/rose-violet';`;

  customFactoryCode = `// styles.scss
@use '@kinetic-ui/core/tokens' as ui;

:root {
  // Generate a complete light theme from primary and secondary seed colors
  @include ui.define-light-theme(#6f34e1, #00bcd4);
}

[data-theme="dark"] {
  // Generate the dark theme equivalents
  @include ui.define-dark-theme(#d0bcff, #66d7e5);
}`;

  darkTheme = `<!-- Toggle via data-theme attribute on <html> -->
<html data-theme="light">  <!-- or "dark" -->`;

  overrideTokens = `:root {
  /* Override global radius for a sharper look */
  --radius-xs: 0px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-full: 9999px;

  /* Force a specific surface color */
  --kin-color-surface: #ffffff;
}`;

  darkOverride = `[data-theme="dark"] {
  /* Give dark mode a slightly blue-tinted background */
  --kin-color-background: #0f172a;
  --kin-color-surface: #1e293b;
}`;

  colorTokens = `/* Main Theme Colors */
--kin-color-primary          /* Main brand color */
--kin-color-secondary        /* Accent color */
--kin-color-success          /* Positive actions */
--kin-color-danger            /* Destructive actions */
--kin-color-warning          /* Cautionary actions */

/* For each color above, the factory generates modifiers: */
--kin-color-[name]-hover     /* Hover state */
--kin-color-[name]-active    /* Active/Pressed state */
--kin-color-[name]-subtle    /* Light tinted background */
--kin-color-[name]-contrast  /* Text reading on subtle backgrounds */

/* Surface & Background */
--kin-color-background       /* Page background */
--kin-color-surface          /* Card/Panel background */
--kin-color-surface-hover    /* Hovered surface */
--kin-color-surface-subtle   /* Muted inset background */

/* Text Colors */
--kin-color-on-primary       /* Text on primary color */
--kin-color-on-background    /* Text on page background */
--kin-color-on-surface       /* Text on surface */
--kin-color-on-surface-variant /* Muted / secondary text */`;

  spacingTokens = `/* Spacing System */
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-5: 1.25rem;
--space-6: 1.5rem;
--space-7: 2rem;
--space-8: 2.5rem;
--space-9: 3rem;
--space-10: 4rem;`;

  toggleCode = `import { DOCUMENT } from '@angular/common';
import { inject, signal } from '@angular/core';

export class MyComponent {
  private doc = inject(DOCUMENT);
  isDark = signal(false);

  toggleTheme() {
    const next = !this.isDark();
    this.isDark.set(next);
    this.doc.documentElement.setAttribute(
      'data-theme', next ? 'dark' : 'light'
    );
  }
}`;
}
