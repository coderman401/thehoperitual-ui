import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';

export type ColorMode = 'light' | 'dark';

export interface ThemePreset {
  readonly value: string;
  readonly label: string;
  readonly primary: string;
  readonly secondary: string;
}

/** Built-in presets. Their CSS ships in `@thehoperitual/ui/tokens/themes/<value>.css`. */
export const THEME_PRESETS: readonly ThemePreset[] = [
  { value: 'meadow', label: 'Meadow (default)', primary: '#58cc02', secondary: '#1cb0f6' },
  { value: 'indigo-cyan', label: 'Indigo / Cyan', primary: '#6366f1', secondary: '#06b6d4' },
  { value: 'rose-violet', label: 'Rose / Violet', primary: '#e11d48', secondary: '#7c3aed' },
  { value: 'teal-amber', label: 'Teal / Amber', primary: '#00796b', secondary: '#ffc107' },
];

const CUSTOM = 'custom';
const CUSTOM_STYLE_ID = 'kin-custom-theme';

/** Owns the <html> theme attributes for the docs app and the live custom theme stylesheet. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly mode = signal<ColorMode>('light');
  readonly preset = signal<string>('meadow');
  readonly hasCustom = signal(false);

  readonly presets = THEME_PRESETS;
  readonly isDark = computed(() => this.mode() === 'dark');

  setMode(mode: ColorMode): void {
    this.mode.set(mode);
    this.document.documentElement.setAttribute('data-theme', mode);
  }

  toggleMode(): void {
    this.setMode(this.isDark() ? 'light' : 'dark');
  }

  setPreset(value: string): void {
    this.preset.set(value);
    this.document.documentElement.setAttribute('data-color-theme', value);
  }

  /**
   * Applies generated theme CSS. The CSS must be scoped to `html[data-color-theme="custom"]`
   * (the builder does this) so it outranks the presets.
   */
  applyCustom(css: string): void {
    let style = this.document.getElementById(CUSTOM_STYLE_ID) as HTMLStyleElement | null;
    if (!style) {
      style = this.document.createElement('style');
      style.id = CUSTOM_STYLE_ID;
      this.document.head.appendChild(style);
    }
    style.textContent = css;
    this.hasCustom.set(true);
    this.setPreset(CUSTOM);
  }

  clearCustom(): void {
    this.document.getElementById(CUSTOM_STYLE_ID)?.remove();
    this.hasCustom.set(false);
    if (this.preset() === CUSTOM) this.setPreset('meadow');
  }
}

export const CUSTOM_THEME_SCOPE = `html[data-color-theme="${CUSTOM}"]`;
