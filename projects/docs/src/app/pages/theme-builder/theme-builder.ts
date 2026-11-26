import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { KinAlert } from '@thehoperitual/ui/alert';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { CardComponent } from '@thehoperitual/ui/card';
import { CheckboxComponent } from '@thehoperitual/ui/checkbox';
import { ChipComponent } from '@thehoperitual/ui/chip';
import { FormFieldComponent, InputComponent } from '@thehoperitual/ui/input';
import { ProgressBarComponent } from '@thehoperitual/ui/progress';
import { SwitchComponent } from '@thehoperitual/ui/switch';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import {
  ContrastCheck,
  DEFAULT_THEME,
  THEME_PRESETS,
  ThemeMode,
  auditTheme,
  generateTheme,
  themeToCss,
} from '@theme-generator';
import { DocPageComponent } from '../../layout/doc-page';
import { ThemeService } from '../../layout/theme.service';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ColorFieldComponent } from './color-field';

const PREVIEW_SCOPE = '.theme-preview';
const PREVIEW_STYLE_ID = 'kin-theme-preview';
const DEFAULT_OPTIONS = generateTheme(DEFAULT_THEME).options;

interface Swatch {
  readonly role: string;
  readonly token: string;
  readonly hex: string;
  readonly on: string;
}

const SWATCH_ROLES: readonly { role: string; suffix: string; use: string }[] = [
  { role: 'Fill', suffix: '', use: 'Button and badge backgrounds' },
  { role: 'Hover', suffix: '-hover', use: 'Pointer over a filled control' },
  { role: 'Pressed', suffix: '-active', use: 'Control while pressed' },
  { role: 'Edge', suffix: '-edge', use: 'Solid bottom edge of raised controls' },
  { role: 'Text', suffix: '-text', use: 'Brand-coloured text on the surface' },
  { role: 'Outline', suffix: '-border', use: 'Outlines and focus rings' },
  { role: 'Tint', suffix: '-subtle', use: 'Selected rows, alert backgrounds' },
  { role: 'Container', suffix: '-container', use: 'Tags and chips when selected' },
];

@Component({
  selector: 'doc-theme-builder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ColorFieldComponent,
    ButtonComponent,
    BadgeComponent,
    CardComponent,
    CheckboxComponent,
    ChipComponent,
    FormFieldComponent,
    InputComponent,
    ProgressBarComponent,
    SwitchComponent,
    KinAlert,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './theme-builder.html',
  styleUrl: './theme-builder.scss',
})
export class ThemeBuilderComponent {
  private readonly document = inject(DOCUMENT);
  private readonly docsTheme = inject(ThemeService);

  protected readonly activeTab = signal('builder');
  protected readonly presets = THEME_PRESETS;

  // ── Inputs ────────────────────────────────────────────────────────────────
  protected readonly primary = signal(DEFAULT_OPTIONS.primary);
  protected readonly secondary = signal(DEFAULT_OPTIONS.secondary);
  protected readonly tertiary = signal(DEFAULT_OPTIONS.tertiary);
  protected readonly success = signal(DEFAULT_OPTIONS.success);
  protected readonly danger = signal(DEFAULT_OPTIONS.danger);
  protected readonly warning = signal(DEFAULT_OPTIONS.warning);
  protected readonly info = signal(DEFAULT_OPTIONS.info);
  protected readonly radius = signal(DEFAULT_OPTIONS.radius);
  protected readonly depth = signal(DEFAULT_OPTIONS.depth);
  protected readonly borderWidth = signal(DEFAULT_OPTIONS.borderWidth);

  protected readonly previewMode = signal<ThemeMode>('light');
  protected readonly previewAnswer = signal('Bonjour');
  protected readonly previewSwitch = signal(true);
  protected readonly previewCheck = signal(true);
  protected readonly copied = signal(false);
  protected readonly docsHasCustom = this.docsTheme.hasCustom;
  protected readonly answers = ['Bonjour', 'Merci', 'Salut'];

  private readonly options = computed(() => ({
    primary: this.primary(),
    secondary: this.secondary(),
    tertiary: this.tertiary(),
    success: this.success(),
    danger: this.danger(),
    warning: this.warning(),
    info: this.info(),
    radius: this.radius(),
    depth: this.depth(),
    borderWidth: this.borderWidth(),
  }));

  // ── Derived theme ─────────────────────────────────────────────────────────
  protected readonly theme = computed(() => generateTheme(this.options()));
  protected readonly previewCss = computed(() =>
    themeToCss(generateTheme({ ...this.options(), scope: PREVIEW_SCOPE })),
  );
  /** The file the user takes away: scoped to :root, light + dark. */
  protected readonly exportCss = computed(() => themeToCss(this.theme()));

  private readonly audit = computed(() => auditTheme(this.theme()));
  protected readonly failing = computed(() => this.audit().filter((c) => !c.pass));
  protected readonly checkCount = computed(() => this.audit().length);
  protected readonly modeChecks = computed<ContrastCheck[]>(() =>
    this.audit().filter((c) => c.mode === this.previewMode()),
  );

  protected readonly swatchGroups = computed(() => {
    const tokens = this.previewMode() === 'light' ? this.theme().light : this.theme().dark;
    return (['primary', 'secondary'] as const).map((name) => ({
      name,
      swatches: SWATCH_ROLES.map<Swatch>(({ role, suffix }) => ({
        role,
        token: `--kin-color-${name}${suffix}`,
        hex: tokens[`--kin-color-${name}${suffix}`] ?? '',
        on: tokens[`--kin-color-on-${name}`] ?? '#000000',
      })),
    }));
  });

  constructor() {
    // Mirror the generated CSS into a <style> so the preview panel (scoped to
    // `.theme-preview`) updates live without touching the rest of the docs.
    effect(() => this.writeStyle(PREVIEW_STYLE_ID, this.previewCss()));
    inject(DestroyRef).onDestroy(() => this.document.getElementById(PREVIEW_STYLE_ID)?.remove());
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  protected usePreset(primary: string, secondary: string): void {
    this.primary.set(primary);
    this.secondary.set(secondary);
  }

  protected reset(): void {
    this.usePreset(DEFAULT_OPTIONS.primary, DEFAULT_OPTIONS.secondary);
    this.tertiary.set(DEFAULT_OPTIONS.tertiary);
    this.success.set(DEFAULT_OPTIONS.success);
    this.danger.set(DEFAULT_OPTIONS.danger);
    this.warning.set(DEFAULT_OPTIONS.warning);
    this.info.set(DEFAULT_OPTIONS.info);
    this.radius.set(DEFAULT_OPTIONS.radius);
    this.depth.set(DEFAULT_OPTIONS.depth);
    this.borderWidth.set(DEFAULT_OPTIONS.borderWidth);
  }

  protected applyToDocs(): void {
    this.docsTheme.applyCustom(this.exportCss());
  }

  protected resetDocs(): void {
    this.docsTheme.clearCustom();
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.exportCss());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }

  protected download(): void {
    const url = URL.createObjectURL(new Blob([this.exportCss()], { type: 'text/css' }));
    const link = this.document.createElement('a');
    link.href = url;
    link.download = 'theme.css';
    link.click();
    URL.revokeObjectURL(url);
  }

  protected setNumber(target: 'radius' | 'depth' | 'borderWidth', event: Event): void {
    this[target].set(Number((event.target as HTMLInputElement).value));
  }

  protected formatRatio(ratio: number): string {
    return `${ratio.toFixed(2)}:1`;
  }

  private writeStyle(id: string, css: string): void {
    let style = this.document.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = this.document.createElement('style');
      style.id = id;
      this.document.head.appendChild(style);
    }
    style.textContent = css;
  }

  // ── Usage tab content ─────────────────────────────────────────────────────
  protected readonly angularJsonCode = `"styles": [
  "node_modules/@thehoperitual/ui/tokens/tokens.css",
  "src/theme.css",
  "src/styles.scss"
]`;

  protected readonly modeCode = `<!-- Light is the default -->
<html>

<!-- Choose a mode -->
<html data-theme="light">
<html data-theme="dark">`;

  protected readonly roleProps: ApiProperty[] = [
    { name: '--kin-color-<name>', type: 'colour', description: 'Brand fill. Nudged by the smallest amount needed when neither white nor ink text reaches 4.5:1 on it.' },
    { name: '--kin-color-on-<name>', type: 'colour', description: 'Label colour on the fill, chosen from white or midnight by contrast. At least 4.5:1.' },
    { name: '--kin-color-<name>-text', type: 'colour', description: 'Brand-coloured text on the page surface. At least 4.5:1.' },
    { name: '--kin-color-<name>-border', type: 'colour', description: 'Outlines, selected borders and focus rings. At least 3:1 on the surface.' },
    { name: '--kin-color-<name>-edge', type: 'colour', description: 'Solid bottom edge of raised controls. At least 3:1 on the surface in light mode.' },
    { name: '--kin-color-<name>-subtle / -container', type: 'colour', description: 'Tinted backgrounds. The text colour for them is -contrast, at least 7:1 on the container.' },
  ];
}
