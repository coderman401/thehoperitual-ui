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
import { KinAlert } from '@kinetic-ui/core/alert';
import { BadgeComponent } from '@kinetic-ui/core/badge';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { CardComponent } from '@kinetic-ui/core/card';
import { CheckboxComponent } from '@kinetic-ui/core/checkbox';
import { ChipComponent } from '@kinetic-ui/core/chip';
import { FormFieldComponent, InputComponent } from '@kinetic-ui/core/input';
import { ProgressBarComponent } from '@kinetic-ui/core/progress';
import { SwitchComponent } from '@kinetic-ui/core/switch';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@kinetic-ui/core/tabs';
import {
  ContrastCheck,
  ThemeMode,
  ThemeOptions,
  auditTheme,
  generateTheme,
  themeToCss,
} from '@kinetic-ui/core/theme';
import { DocPageComponent } from '../../layout/doc-page';
import { CUSTOM_THEME_SCOPE, THEME_PRESETS, ThemeService } from '../../layout/theme.service';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ColorFieldComponent } from './color-field';

const PREVIEW_SCOPE = '.theme-preview';
const PREVIEW_STYLE_ID = 'kin-theme-preview';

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
    ImportBlockComponent,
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
  protected readonly primary = signal('#58cc02');
  protected readonly secondary = signal('#1cb0f6');
  protected readonly tertiary = signal('#ce82ff');
  protected readonly success = signal('#2e9e3e');
  protected readonly danger = signal('#ff4b4b');
  protected readonly warning = signal('#ffc800');
  protected readonly info = signal('#2b70c9');
  protected readonly radius = signal(12);
  protected readonly depth = signal(4);
  protected readonly borderWidth = signal(2);

  protected readonly previewMode = signal<ThemeMode>('light');
  protected readonly previewAnswer = signal('Bonjour');
  protected readonly previewSwitch = signal(true);
  protected readonly previewCheck = signal(true);
  protected readonly copied = signal(false);
  protected readonly docsHasCustom = this.docsTheme.hasCustom;
  protected readonly answers = ['Bonjour', 'Merci', 'Salut'];

  private readonly options = computed<ThemeOptions>(() => ({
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
    themeToCss(generateTheme({ ...this.options(), scope: PREVIEW_SCOPE, followSystem: false })),
  );
  /** The file the user takes away: scoped to :root, light + dark + system preference. */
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

  protected readonly cliCommand = computed(
    () =>
      `npm run theme -- --primary "${this.primary()}" --secondary "${this.secondary()}" ` +
      `--radius ${this.radius()} --depth ${this.depth()} --out src/theme.css`,
  );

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
    this.usePreset('#58cc02', '#1cb0f6');
    this.tertiary.set('#ce82ff');
    this.success.set('#2e9e3e');
    this.danger.set('#ff4b4b');
    this.warning.set('#ffc800');
    this.info.set('#2b70c9');
    this.radius.set(12);
    this.depth.set(4);
    this.borderWidth.set(2);
  }

  protected applyToDocs(): void {
    const scoped = themeToCss(generateTheme({ ...this.options(), scope: CUSTOM_THEME_SCOPE }));
    this.docsTheme.applyCustom(scoped);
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
  protected readonly angularJsonCode = `// angular.json → projects → your-app → architect → build → options
"styles": [
  "node_modules/@kinetic-ui/core/tokens/tokens.css",
  "src/theme.css",
  "src/styles.scss"
]`;

  protected readonly modeCode = `<!-- Follows the operating system by default -->
<html>

<!-- Force a mode -->
<html data-theme="light">
<html data-theme="dark">`;

  protected readonly apiCode = `import { generateTheme, themeToCss, auditTheme } from '@kinetic-ui/core/theme';

const theme = generateTheme({ primary: '#58cc02', secondary: '#1cb0f6' });

themeToCss(theme);            // string of CSS custom properties
auditTheme(theme);            // every text / outline pair with its ratio
theme.light['--kin-color-primary-text']; // read a single token`;

  protected readonly optionProps: ApiProperty[] = [
    { name: 'primary', type: 'string', description: 'Brand colour as hex. Fills raised buttons, checked controls and the active page.' },
    { name: 'secondary', type: 'string', description: 'Companion colour for secondary actions, links and highlights.' },
    { name: 'tertiary', type: 'string', default: '#ce82ff', description: 'Optional third accent.' },
    { name: 'success | danger | warning | info', type: 'string', default: 'see source', description: 'Optional feedback colours. Each gets the same accessible role set as primary.' },
    { name: 'radius', type: 'number', default: '12', description: 'The one corner radius in px (0–32). Small controls use half.' },
    { name: 'depth', type: 'number', default: '4', description: 'Thickness in px of the solid bottom edge on raised controls (0–6). 0 makes them flat.' },
    { name: 'borderWidth', type: 'number', default: '2', description: 'Outline thickness in px (1–4).' },
    { name: 'scope', type: 'string', default: "':root'", description: 'Selector the light theme is attached to. Use it to ship several themes side by side.' },
    { name: 'followSystem', type: 'boolean', default: 'true', description: 'Also emit a prefers-color-scheme: dark block.' },
  ];

  protected readonly roleProps: ApiProperty[] = [
    { name: '--kin-color-<name>', type: 'colour', description: 'Brand fill. Nudged by the smallest amount needed when neither white nor ink text reaches 4.5:1 on it.' },
    { name: '--kin-color-on-<name>', type: 'colour', description: 'Label colour on the fill, chosen from white or midnight by contrast. At least 4.5:1.' },
    { name: '--kin-color-<name>-text', type: 'colour', description: 'Brand-coloured text on the page surface. At least 4.5:1.' },
    { name: '--kin-color-<name>-border', type: 'colour', description: 'Outlines, selected borders and focus rings. At least 3:1 on the surface.' },
    { name: '--kin-color-<name>-edge', type: 'colour', description: 'Solid bottom edge of raised controls. At least 3:1 on the surface in light mode.' },
    { name: '--kin-color-<name>-subtle / -container', type: 'colour', description: 'Tinted backgrounds. The text colour for them is -contrast, at least 7:1 on the container.' },
  ];
}
