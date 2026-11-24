import { describe, expect, it } from 'vitest';
import { contrast, ensureContrast, isHex, luminance, normalizeHex } from './color-utils';
import { auditTheme, generateTheme, themeToCss } from './theme-generator';

const SEEDS: [string, string][] = [
  ['#58cc02', '#1cb0f6'], // reference pair
  ['#6366f1', '#06b6d4'], // mid-tone: fails with both white and ink until nudged
  ['#e11d48', '#7c3aed'],
  ['#ffc800', '#ff9600'], // light, saturated
  ['#000000', '#ffffff'], // extremes
  ['#808080', '#777777'], // mid-grey
  ['#00796b', '#ffc107'],
];

describe('color-utils', () => {
  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 1);
    expect(luminance('#ffffff')).toBe(1);
  });

  it('normalises and validates hex', () => {
    expect(normalizeHex('#ABC')).toBe('#aabbcc');
    expect(isHex('#58cc02')).toBe(true);
    expect(isHex('58cc0')).toBe(false);
  });

  it('ensureContrast reaches the target and leaves passing colours alone', () => {
    const darker = ensureContrast('#58cc02', '#ffffff', 4.5, 'darker');
    expect(contrast(darker, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    expect(ensureContrast('#000000', '#ffffff', 4.5, 'darker')).toBe('#000000');
  });
});

describe('generateTheme', () => {
  it.each(SEEDS)('every audited pair passes for %s / %s', (primary, secondary) => {
    const theme = generateTheme({ primary, secondary });
    const failing = auditTheme(theme).filter((c) => !c.pass);
    expect(failing.map((c) => `${c.mode} ${c.label} ${c.ratio.toFixed(2)}`)).toEqual([]);
  });

  it('keeps the reference primary exactly as provided', () => {
    const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });
    expect(theme.light['--kin-color-primary']).toBe('#58cc02');
    // Dark mode lifts the fill; it must still pass AA with its label.
    expect(theme.dark['--kin-color-primary']).not.toBe('#58cc02');
    expect(theme.light['--kin-color-secondary']).toBe('#1cb0f6');
  });

  it('uses dark ink on the light green and brand-tinted text that is readable', () => {
    const { light } = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });
    expect(light['--kin-color-on-primary']).toBe('#000437');
    expect(contrast(light['--kin-color-primary-text'] as string, '#ffffff')).toBeGreaterThanOrEqual(4.5);
  });

  it('emits the same token names for light and dark', () => {
    const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });
    expect(Object.keys(theme.dark).sort()).toEqual(Object.keys(theme.light).sort());
  });

  it('never emits shadows or gradients', () => {
    const css = themeToCss(generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' }));
    expect(css).not.toMatch(/gradient|box-shadow|rgba\(0, 0, 0/);
  });

  it('clamps shape options and validates colours', () => {
    const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6', radius: 99, depth: -3 });
    expect(theme.shape['--radius-base']).toBe('32px');
    expect(theme.shape['--kin-edge-width']).toBe('0px');
    expect(() => generateTheme({ primary: 'green', secondary: '#1cb0f6' })).toThrow(/hex/);
  });
});

describe('themeToCss', () => {
  const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });

  it('writes light, dark and system-preference blocks at :root', () => {
    const css = themeToCss(theme);
    expect(css).toContain(":root,\n[data-theme='light'] {");
    expect(css).toContain("[data-theme='dark'] {");
    expect(css).toContain('@media (prefers-color-scheme: dark)');
  });

  it('supports a custom scope and can skip the system block', () => {
    const scoped = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6', scope: '.preview', followSystem: false });
    const css = themeToCss(scoped);
    expect(css).toContain('.preview {');
    expect(css).toContain(".preview[data-theme='dark'] {");
    expect(css).not.toContain('prefers-color-scheme');
  });
});
