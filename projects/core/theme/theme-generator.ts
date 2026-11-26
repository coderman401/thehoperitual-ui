import {
  WCAG,
  contrast,
  darken,
  ensureContrast,
  hexToRgb,
  isHex,
  lighten,
  luminance,
  mix,
  normalizeHex,
  pickOn,
} from './color-utils';

/** Ink used for text placed on light brand fills (Duolingo "Midnight"). */
export const INK = '#000437';
const PAPER = '#ffffff';

export type ThemeMode = 'light' | 'dark';

export interface ThemeOptions {
  /** Brand colour. Fills primary actions. */
  primary: string;
  /** Companion colour for secondary actions and highlights. */
  secondary: string;
  tertiary?: string;
  success?: string;
  danger?: string;
  warning?: string;
  info?: string;
  /** Base corner radius in px. Default 12. */
  radius?: number;
  /** Thickness of the solid "pressable" bottom edge in px. 0 = flat. Default 4. */
  depth?: number;
  /** Border width in px. Default 2. */
  borderWidth?: number;
  /**
   * CSS selector the light theme is scoped to. Default `:root`.
   * Use e.g. `html[data-color-theme="ocean"]` to ship several themes side by side.
   */
  scope?: string;
  /** Also emit a `prefers-color-scheme: dark` block. Default true. */
  followSystem?: boolean;
}

export type TokenMap = Readonly<Record<string, string>>;

export interface GeneratedTheme {
  readonly light: TokenMap;
  readonly dark: TokenMap;
  readonly shape: TokenMap;
  readonly options: Required<Omit<ThemeOptions, 'scope'>> & { scope: string };
}

export const DEFAULT_THEME: Required<Pick<ThemeOptions, 'primary' | 'secondary'>> = {
  primary: '#58cc02',
  secondary: '#1cb0f6',
};

const DEFAULTS = {
  tertiary: '#ce82ff',
  success: '#2e9e3e',
  danger: '#ff4b4b',
  warning: '#ffc800',
  info: '#2b70c9',
  radius: 12,
  depth: 4,
  borderWidth: 2,
  followSystem: true,
  scope: ':root',
} as const;

// ── Neutral scales ────────────────────────────────────────────────────────────
// Neutrals are fixed (not tinted by the brand colour) so any brand pair sits on the
// same calm canvas. Every text/background pair below is verified in `auditTheme`.
const NEUTRALS: Record<ThemeMode, Record<string, string>> = {
  light: {
    background: '#ffffff',
    'on-background': '#3c3c3c',
    surface: '#ffffff',
    'on-surface': '#3c3c3c',
    'on-surface-variant': '#6b6b6b',
    'surface-hover': '#f7f7f7',
    'surface-active': '#efefef',
    'surface-subtle': '#f7f7f7',
    'surface-muted': '#f7f7f7',
    'surface-contrast': '#4b4b4b',
    'surface-container': '#ffffff',
    'on-surface-container': '#3c3c3c',
    'surface-overlay': 'rgba(255, 255, 255, 0.8)',
    outline: '#8c8c8c',
    'outline-variant': '#e5e5e5',
    'surface-dim': '#e5e5e5',
    'surface-bright': '#ffffff',
    'surface-container-lowest': '#ffffff',
    'surface-container-low': '#f7f7f7',
    'surface-container-high': '#efefef',
    'surface-container-highest': '#e5e5e5',
    'inverse-surface': '#3c3c3c',
    'inverse-on-surface': '#ffffff',
    scrim: '#000000',
    shadow: '#000000',
    neutral: '#e5e5e5',
    'on-neutral': '#3c3c3c',
    'neutral-hover': '#d6d6d6',
    'neutral-active': '#d6d6d6',
    'neutral-edge': '#a8a8a8',
    'neutral-sheen': '#ffffff',
    'neutral-subtle': '#f7f7f7',
    'neutral-container': '#efefef',
    'neutral-contrast': '#3c3c3c',
    'neutral-text': '#3c3c3c',
    'neutral-border': '#8c8c8c',
  },
  dark: {
    background: '#131f24',
    'on-background': '#f1f7fb',
    surface: '#202f36',
    'on-surface': '#f1f7fb',
    'on-surface-variant': '#a7b4bb',
    'surface-hover': '#2a3b43',
    'surface-active': '#37464f',
    'surface-subtle': '#1a272d',
    'surface-muted': '#2a3b43',
    'surface-contrast': '#dbe4e9',
    'surface-container': '#202f36',
    'on-surface-container': '#f1f7fb',
    'surface-overlay': 'rgba(19, 31, 36, 0.8)',
    outline: '#71838c',
    'outline-variant': '#37464f',
    'surface-dim': '#0e171b',
    'surface-bright': '#2a3b43',
    'surface-container-lowest': '#0e171b',
    'surface-container-low': '#1a272d',
    'surface-container-high': '#2a3b43',
    'surface-container-highest': '#37464f',
    'inverse-surface': '#f1f7fb',
    'inverse-on-surface': '#131f24',
    scrim: '#000000',
    shadow: '#000000',
    neutral: '#37464f',
    'on-neutral': '#f1f7fb',
    'neutral-hover': '#46575f',
    'neutral-active': '#46575f',
    'neutral-edge': '#0e171b',
    'neutral-sheen': '#46575f',
    'neutral-subtle': '#2a3b43',
    'neutral-container': '#37464f',
    'neutral-contrast': '#f1f7fb',
    'neutral-text': '#f1f7fb',
    'neutral-border': '#71838c',
  },
};

const PALETTE_NAMES = [
  'primary',
  'secondary',
  'tertiary',
  'success',
  'danger',
  'warning',
  'info',
] as const;
export type PaletteName = (typeof PALETTE_NAMES)[number] | 'error';

/**
 * Mid-tone brand colours (e.g. #6366f1) can fail 4.5:1 with both white and ink labels.
 * Nudge the fill by the smallest amount that lets one of them pass — usually imperceptible.
 */
function legibleFill(seed: string): string {
  if (Math.max(contrast(seed, PAPER), contrast(seed, INK)) >= WCAG.text) return seed;
  const darker = ensureContrast(seed, PAPER, WCAG.text, 'darker');
  const lighter = ensureContrast(seed, INK, WCAG.text, 'lighter');
  const distance = (c: string): number => {
    const a = hexToRgb(seed);
    const b = hexToRgb(c);
    return Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);
  };
  return distance(darker) <= distance(lighter) ? darker : lighter;
}

/**
 * Builds the role tokens for one seed colour in one mode.
 * Roles (suffixes of `--kin-color-<name>-…`):
 *   (none)   brand fill                       on-<name>         text/icon ON the fill (≥ 4.5:1)
 *   text     brand-coloured text on surface (≥ 4.5:1)
 *   border   brand-coloured outline          (≥ 3:1)  — also the focus ring
 *   edge     solid bottom edge of filled controls (≥ 3:1 on surface)
 *   subtle / container   tinted backgrounds   contrast / on-container   text on them (≥ 7:1)
 */
function paletteTokens(name: string, seedInput: string, mode: ThemeMode): Record<string, string> {
  // Dark mode lifts the fill so brand colours glow on the navy surface instead of sinking into it.
  const base = legibleFill(normalizeHex(seedInput));
  const seed = mode === 'dark' ? legibleFill(lighten(base, 0.3)) : base;
  const surface = NEUTRALS[mode]['surface'] as string;
  const dir = mode === 'light' ? 'darker' : 'lighter';
  // Brand text and outlines appear on the surface, the page and muted panels. Check against
  // whichever of them is hardest (darkest in light mode, lightest in dark mode).
  const n = NEUTRALS[mode];
  const grounds = [surface, n['background'], n['surface-muted'], n['surface-active']] as string[];
  const hardest = grounds.reduce((a, b) =>
    (luminance(a) < luminance(b)) === (mode === 'light') ? a : b,
  );

  // Pick the label colour from the resting fill, then move hover/pressed shades in the
  // direction that keeps that label legible: darker under white text, lighter under ink.
  const on = pickOn([seed], PAPER, INK);
  const onIsLight = on === PAPER;
  const keepLegible = (shade: string): string => (contrast(on, shade) >= WCAG.text ? shade : seed);
  const hover = keepLegible(onIsLight ? darken(seed, 0.08) : lighten(seed, 0.1));
  const active = keepLegible(darken(seed, onIsLight ? 0.16 : 0.07));

  const border = ensureContrast(seed, hardest, WCAG.ui, dir);
  const text = ensureContrast(seed, hardest, WCAG.text, dir);
  const edge =
    mode === 'light'
      ? ensureContrast(darken(seed, 0.2), surface, WCAG.ui, 'darker')
      : darken(seed, 0.22);

  const tint = (amount: number): string => mix(surface, seed, amount);
  const subtle = tint(mode === 'light' ? 0.1 : 0.16);
  const subtleHover = tint(mode === 'light' ? 0.17 : 0.24);
  const container = tint(mode === 'light' ? 0.2 : 0.3);
  const containerHover = tint(mode === 'light' ? 0.28 : 0.38);
  const onContainer = ensureContrast(seed, containerHover, WCAG.textEnhanced, dir);

  const k = `--kin-color-${name}`;
  return {
    [k]: seed,
    [`--kin-color-on-${name}`]: on,
    [`${k}-hover`]: hover,
    [`${k}-active`]: active,
    [`${k}-focus`]: border,
    [`${k}-edge`]: edge,
    [`${k}-sheen`]: mode === 'light' ? lighten(seed, 0.3) : lighten(seed, 0.16),
    [`${k}-text`]: text,
    [`${k}-border`]: border,
    [`${k}-border-hover`]: ensureContrast(border, surface, WCAG.ui + 0.5, dir),
    [`${k}-ring`]: border,
    [`${k}-subtle`]: subtle,
    [`${k}-subtle-hover`]: subtleHover,
    [`${k}-muted`]: tint(0.4),
    [`${k}-container`]: container,
    [`--kin-color-on-${name}-container`]: onContainer,
    [`${k}-container-hover`]: containerHover,
    [`${k}-contrast`]: onContainer,
  };
}

function modeTokens(options: GeneratedTheme['options'], mode: ThemeMode): Record<string, string> {
  const tokens: Record<string, string> = {};
  const seeds: Record<string, string> = {
    primary: options.primary,
    secondary: options.secondary,
    tertiary: options.tertiary,
    success: options.success,
    danger: options.danger,
    warning: options.warning,
    info: options.info,
  };

  for (const name of PALETTE_NAMES) {
    Object.assign(tokens, paletteTokens(name, seeds[name] as string, mode));
  }
  Object.assign(tokens, paletteTokens('error', options.danger, mode));

  const n = NEUTRALS[mode];
  for (const [role, value] of Object.entries(n)) {
    tokens[`--kin-color-${role}`] = value;
  }

  // Brand-tinted inverse accent (used by snackbars / tooltips on the inverse surface).
  const primary = tokens['--kin-color-primary'] as string;
  tokens['--kin-color-inverse-primary'] =
    mode === 'light'
      ? ensureContrast(primary, n['inverse-surface'] as string, WCAG.text, 'lighter')
      : ensureContrast(primary, n['inverse-surface'] as string, WCAG.text, 'darker');
  return tokens;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveOptions(input: ThemeOptions): GeneratedTheme['options'] {
  const check = (label: string, value: string): string => {
    if (!isHex(value)) throw new Error(`${label} must be a hex colour, received "${value}"`);
    return normalizeHex(value);
  };
  return {
    primary: check('primary', input.primary),
    secondary: check('secondary', input.secondary),
    tertiary: check('tertiary', input.tertiary ?? DEFAULTS.tertiary),
    success: check('success', input.success ?? DEFAULTS.success),
    danger: check('danger', input.danger ?? DEFAULTS.danger),
    warning: check('warning', input.warning ?? DEFAULTS.warning),
    info: check('info', input.info ?? DEFAULTS.info),
    radius: clamp(Math.round(input.radius ?? DEFAULTS.radius), 0, 32),
    depth: clamp(Math.round(input.depth ?? DEFAULTS.depth), 0, 6),
    borderWidth: clamp(Math.round(input.borderWidth ?? DEFAULTS.borderWidth), 1, 4),
    followSystem: input.followSystem ?? DEFAULTS.followSystem,
    scope: input.scope ?? DEFAULTS.scope,
  };
}

/** Generates accessible light and dark token maps from a primary and secondary colour. */
export function generateTheme(input: ThemeOptions): GeneratedTheme {
  const options = resolveOptions(input);
  return {
    options,
    light: modeTokens(options, 'light'),
    dark: modeTokens(options, 'dark'),
    shape: {
      '--radius-base': `${options.radius}px`,
      '--kin-edge-width': `${options.depth}px`,
      '--kin-border-width': `${options.borderWidth}px`,
    },
  };
}

// ── CSS output ────────────────────────────────────────────────────────────────

const block = (selector: string, tokens: TokenMap): string =>
  `${selector} {\n${Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')}\n}\n`;

/** Serialises a theme to a stylesheet of plain CSS custom properties. */
export function themeToCss(theme: GeneratedTheme): string {
  const { scope, followSystem, primary, secondary } = theme.options;
  const isRoot = scope === ':root';
  const lightSel = isRoot ? ":root,\n[data-theme='light']" : scope;
  const darkSel = isRoot ? "[data-theme='dark']" : `${scope}[data-theme='dark']`;

  const parts = [
    `/* Hope Ritual UI theme — primary ${primary}, secondary ${secondary}.\n   Generated; every text, border and focus pair is checked against WCAG 2.2 AA. */\n`,
    block(lightSel, { ...theme.shape, ...theme.light }),
    block(darkSel, theme.dark),
  ];

  if (followSystem) {
    const sysSel = isRoot ? ":root:not([data-theme='light']):not([data-theme='dark'])" : `${scope}:not([data-theme='light']):not([data-theme='dark'])`;
    const inner = block(sysSel, theme.dark)
      .split('\n')
      .map((line) => (line ? `  ${line}` : line))
      .join('\n');
    parts.push(`@media (prefers-color-scheme: dark) {\n${inner}}\n`);
  }
  return parts.join('\n');
}

// ── Accessibility audit ───────────────────────────────────────────────────────

export type ContrastLevel = 'AAA' | 'AA' | 'UI' | 'Fail';

export interface ContrastCheck {
  readonly mode: ThemeMode;
  readonly label: string;
  readonly foreground: string;
  readonly background: string;
  readonly ratio: number;
  /** Minimum ratio this pair needs (4.5 text, 3 non-text). */
  readonly required: number;
  readonly level: ContrastLevel;
  readonly pass: boolean;
}

function grade(ratio: number, required: number): ContrastLevel {
  if (ratio >= WCAG.textEnhanced) return 'AAA';
  if (ratio >= WCAG.text) return 'AA';
  if (ratio >= WCAG.ui) return required <= WCAG.ui ? 'UI' : 'Fail';
  return 'Fail';
}

/** Verifies every foreground/background pair the components rely on. */
export function auditTheme(theme: GeneratedTheme): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const modes: [ThemeMode, TokenMap][] = [
    ['light', theme.light],
    ['dark', theme.dark],
  ];

  for (const [mode, t] of modes) {
    const v = (token: string): string => t[`--kin-color-${token}`] as string;
    const add = (label: string, fg: string, bg: string, required: number): void => {
      const ratio = contrast(fg, bg);
      checks.push({
        mode,
        label,
        foreground: fg,
        background: bg,
        ratio,
        required,
        level: grade(ratio, required),
        pass: ratio >= required,
      });
    };

    add('Body text on surface', v('on-surface'), v('surface'), WCAG.text);
    add('Secondary text on surface', v('on-surface-variant'), v('surface'), WCAG.text);
    add('Secondary text on muted surface', v('on-surface-variant'), v('surface-muted'), WCAG.text);
    add('Body text on page', v('on-background'), v('background'), WCAG.text);
    add('Form control border', v('outline'), v('surface'), WCAG.ui);
    add('Form control border on page', v('outline'), v('background'), WCAG.ui);
    add('Secondary text on page', v('on-surface-variant'), v('background'), WCAG.text);
    add('Neutral button label', v('on-neutral'), v('neutral'), WCAG.text);
    add('Neutral text on tint', v('neutral-contrast'), v('neutral-container'), WCAG.text);

    for (const name of [...PALETTE_NAMES]) {
      add(`${name}: label on fill`, v(`on-${name}`), v(name), WCAG.text);
      add(`${name}: label on fill (hover)`, v(`on-${name}`), v(`${name}-hover`), WCAG.text);
      add(`${name}: label on fill (pressed)`, v(`on-${name}`), v(`${name}-active`), WCAG.text);
      add(`${name}: text on surface`, v(`${name}-text`), v('surface'), WCAG.text);
      add(`${name}: text on page`, v(`${name}-text`), v('background'), WCAG.text);
      add(`${name}: text on muted`, v(`${name}-text`), v('surface-muted'), WCAG.text);
      add(`${name}: outline / focus ring`, v(`${name}-border`), v('surface'), WCAG.ui);
      add(`${name}: text on tint`, v(`${name}-contrast`), v(`${name}-container`), WCAG.text);
    }
  }
  return checks;
}
