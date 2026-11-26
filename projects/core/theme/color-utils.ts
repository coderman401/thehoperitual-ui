/**
 * Pure colour maths used by the theme generator.
 * No DOM, no dependencies — runs in the browser, in Node and in build scripts.
 */

export interface Rgb {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

/** WCAG 2.x contrast thresholds. */
export const WCAG = {
  /** Body text (AA). */
  text: 4.5,
  /** Large text, icons, borders and focus indicators (AA / SC 1.4.11). */
  ui: 3,
  /** Body text (AAA). */
  textEnhanced: 7,
} as const;

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

export function isHex(value: string): boolean {
  return HEX_RE.test(value.trim());
}

export function hexToRgb(hex: string): Rgb {
  const match = HEX_RE.exec(hex.trim());
  if (!match) {
    throw new Error(`Invalid hex colour: "${hex}"`);
  }
  let digits = match[1] as string;
  if (digits.length === 3) {
    digits = digits
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const n = parseInt(digits, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

const toByte = (n: number): number => Math.min(255, Math.max(0, Math.round(n)));

export function rgbToHex({ r, g, b }: Rgb): string {
  return '#' + [r, g, b].map((c) => toByte(c).toString(16).padStart(2, '0')).join('');
}

export function normalizeHex(hex: string): string {
  return rgbToHex(hexToRgb(hex));
}

/** WCAG relative luminance (0 = black, 1 = white). */
export function luminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const lin = (v: number): number => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG contrast ratio between two colours (1 – 21). */
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Linear mix: `amount` (0–1) of `with` blended into `base`. */
export function mix(base: string, withColor: string, amount: number): string {
  const a = hexToRgb(base);
  const b = hexToRgb(withColor);
  const t = Math.min(1, Math.max(0, amount));
  return rgbToHex({
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  });
}

export const lighten = (hex: string, amount: number): string => mix(hex, '#ffffff', amount);
export const darken = (hex: string, amount: number): string => mix(hex, '#000000', amount);

/**
 * Moves `color` toward black (`direction: 'darker'`) or white (`'lighter'`)
 * in 2% steps until it reaches `minRatio` against `against`.
 * Keeps the hue; returns the original colour when it already passes.
 */
export function ensureContrast(
  color: string,
  against: string,
  minRatio: number,
  direction: 'darker' | 'lighter',
): string {
  const target = direction === 'darker' ? '#000000' : '#ffffff';
  let current = normalizeHex(color);
  for (let step = 0; step <= 50 && contrast(current, against) < minRatio; step++) {
    current = mix(color, target, (step + 1) * 0.02);
  }
  return current;
}

/**
 * Picks whichever of the two ink colours has the better *worst-case* contrast
 * across every background it will sit on (base, hover, active …).
 */
export function pickOn(backgrounds: readonly string[], light: string, dark: string): string {
  const worst = (ink: string): number => Math.min(...backgrounds.map((bg) => contrast(ink, bg)));
  return worst(dark) >= worst(light) ? dark : light;
}

/** Perceived hue in degrees (0–360). */
export function hue(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  if (d === 0) return 0;
  let h: number;
  if (max === rn) h = ((gn - bn) / d) % 6;
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return (h * 60 + 360) % 360;
}
