import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-theming',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, CodeBlockComponent, RouterLink],
  templateUrl: './theming-doc.html',
})
export class ThemingDocComponent {
  installCode = `npm install @kinetic-ui/core`;

  stylesCode = `// angular.json → styles
"styles": [
  "node_modules/@kinetic-ui/core/tokens/tokens.css",          // shape, type, spacing, component tokens
  "node_modules/@kinetic-ui/core/tokens/themes/meadow.css", // colours (light + dark)
  "src/styles.scss"
]`;

  fontCode = `<!-- The default type is Nunito; set --font-family-primary to use your own -->
<link
  href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800;900&display=swap"
  rel="stylesheet"
/>`;

  presetCode = `<!-- Presets are scoped to html[data-color-theme]. Load the ones you want to switch between. -->
<html data-color-theme="rose-violet">`;

  cliCode = `npm run theme -- --primary "#58cc02" --secondary "#1cb0f6" --out src/theme.css

# optional: --radius 12 --depth 4 --border 2 --audit`;

  apiCode = `import { generateTheme, themeToCss, auditTheme } from '@kinetic-ui/core/theme';

const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });
const css = themeToCss(theme);
const failing = auditTheme(theme).filter((check) => !check.pass); // [] when AA is met`;

  darkCode = `<!-- Follows the OS by default; force a mode with data-theme -->
<html data-theme="dark">`;

  toggleCode = `import { DOCUMENT } from '@angular/common';
import { inject, signal } from '@angular/core';

export class MyComponent {
  private doc = inject(DOCUMENT);
  isDark = signal(false);

  toggle() {
    this.isDark.update((dark) => !dark);
    this.doc.documentElement.setAttribute('data-theme', this.isDark() ? 'dark' : 'light');
  }
}`;

  shapeCode = `:root {
  --radius-base: 12px;      /* the one corner radius; small controls use half */
  --kin-border-width: 2px;  /* controls you press or type into */
  --kin-hairline: 2px;      /* static surfaces: cards, dividers, tables */
  --kin-edge-width: 4px;    /* solid bottom edge on raised controls; 0 = flat */
}`;

  overrideCode = `/* Restyle a single component without touching the theme */
.toolbar {
  --kin-btn-border-radius: var(--radius-inner);
  --kin-btn-text-transform: none;
}`;

  nestedCode = `// A themed section inside an app that uses a different theme.
// Component tokens reference theme colours, so re-declare them in the section.
@use '@kinetic-ui/core/tokens/derived' as tokens;

.promo-section {
  @include tokens.derived-tokens;
}`;

  roleCode = `/* For each of primary, secondary, tertiary, success, danger, warning, info: */
--kin-color-<name>              /* fill: buttons, checked controls */
--kin-color-on-<name>           /* label on the fill (>= 4.5:1) */
--kin-color-<name>-hover        /* fill on hover */
--kin-color-<name>-active       /* fill while pressed */
--kin-color-<name>-edge         /* solid bottom edge of raised controls */
--kin-color-<name>-text         /* coloured text on the surface (>= 4.5:1) */
--kin-color-<name>-border       /* outlines, focus rings (>= 3:1) */
--kin-color-<name>-subtle       /* light tinted background */
--kin-color-<name>-container    /* stronger tint: selected chips, tags */
--kin-color-<name>-contrast     /* text on the tints (>= 7:1) */

/* Surfaces and text */
--kin-color-background  --kin-color-on-background
--kin-color-surface     --kin-color-on-surface     --kin-color-on-surface-variant
--kin-color-outline (>= 3:1, form controls)   --kin-color-outline-variant (dividers)`;

  spacingCode = `/* 4px grid */
--space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;  --space-4: 1rem;
--space-5: 1.25rem;  --space-6: 1.5rem;  --space-7: 2rem;     --space-8: 2.5rem;
--space-9: 3rem;     --space-10: 4rem;   --space-11: 5rem;    --space-12: 6rem;

/* Type */
--font-size-xs: 13px;  --font-size-sm: 15px;  --font-size-lg: 19px;
--font-size-2xl: 32px; --font-size-3xl: 48px; --font-size-4xl: 64px;
--letter-spacing-base: 0.053em;  --letter-spacing-display: -0.02em;`;
}
