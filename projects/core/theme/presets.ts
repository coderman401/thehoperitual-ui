import { DEFAULT_THEME } from './theme-generator';

/** Built-in palettes and their corresponding stylesheet names. */
export const THEME_PRESETS = [
  { value: 'meadow', label: 'Meadow (default)', ...DEFAULT_THEME },
  { value: 'indigo-cyan', label: 'Indigo / Cyan', primary: '#6366f1', secondary: '#06b6d4' },
  { value: 'rose-violet', label: 'Rose / Violet', primary: '#e11d48', secondary: '#7c3aed' },
  { value: 'teal-amber', label: 'Teal / Amber', primary: '#00796b', secondary: '#ffc107' },
] as const;
