import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import {
  CssToken,
  DocCssTokenTableComponent,
} from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { ProgressBarComponent } from '@thehoperitual/ui/progress';
import { SpinnerComponent } from '@thehoperitual/ui/progress';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { single } from 'rxjs';

@Component({
  selector: 'doc-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    DocCssTokenTableComponent,
    ImportBlockComponent,
    ProgressBarComponent,
    SpinnerComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    ButtonComponent,
  ],
  templateUrl: './progress-doc.html',
})
export class ProgressDocComponent {
  activeTab = signal('overview');

  // ── Progress Bar API ───────────────────────────────────────────────────
  progressBarInputs: ApiProperty[] = [
    { name: 'value', type: 'number', default: '0', description: 'Current progress value.' },
    { name: 'max', type: 'number', default: '100', description: 'Maximum value (denominator).' },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger'",
      default: "'primary'",
      description: 'Semantic color of the fill.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Height of the track.',
    },
    {
      name: 'indeterminate',
      type: 'boolean',
      default: 'false',
      description: 'Shows an animated sliding bar instead of a fixed fill.',
    },
    {
      name: 'striped',
      type: 'boolean',
      default: 'false',
      description: 'Adds an animated stripe pattern over the fill.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Text label shown above the bar (requires showLabel).',
    },
    {
      name: 'showLabel',
      type: 'boolean',
      default: 'false',
      description: 'Renders the label row with label text and percentage.',
    },
  ];

  progressBarCssTokens: CssToken[] = [
    {
      name: '--kin-progress-track',
      fallback: 'var(--kin-color-surface-active)',
      description: 'Background color of the track.',
    },
    {
      name: '--kin-progress-fill',
      fallback: 'var(--kin-color-primary-border)',
      description: 'Color of the progress fill.',
    },
    {
      name: '--kin-progress-radius',
      fallback: 'var(--radius-base)',
      description: 'Border radius of the track and fill.',
    },
    {
      name: '--kin-progress-height',
      fallback: 'var(--space-3)',
      description: 'Height of the track. Overridden by size variants.',
    },
    {
      name: '--kin-progress-duration',
      fallback: '5.6s',
      description: 'Duration of the indeterminate slide animation. Striped bars use their own timing.',
    },
  ];

  // ── Spinner API ────────────────────────────────────────────────────────
  spinnerInputs: ApiProperty[] = [
    { name: 'value', type: 'number', default: '0', description: 'Current value for determinate mode.' },
    { name: 'max', type: 'number', default: '100', description: 'Maximum value for determinate mode.' },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'",
      default: "'primary'",
      description: 'Semantic stroke color.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number",
      default: "'md'",
      description: 'A preset, or a diameter in px for any other size (8 or more).',
    },
    {
      name: 'strokeWidth',
      type: 'number | undefined',
      default: 'undefined',
      description: 'Ring width in px. Empty uses the width for the size (2 px at xs up to 4 px at xl). Capped at a quarter of the diameter.',
    },
    {
      name: 'indeterminate',
      type: 'boolean',
      default: 'true',
      description: 'Plays the rotate + stroke-dash animation.',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Accessible label (aria-label) and visible text when showLabel is true.',
    },
    {
      name: 'showLabel',
      type: 'boolean',
      default: 'false',
      description: 'Shows the label text below the SVG.',
    },
  ];

  spinnerCssTokens: CssToken[] = [
    {
      name: '--kin-spinner-color',
      fallback: 'var(--kin-color-primary-border)',
      description: 'Stroke color of the arc.',
    },
    {
      name: '--kin-spinner-track',
      fallback: 'var(--kin-color-outline-variant)',
      description: 'Stroke color of the background ring.',
    },
    {
      name: '--kin-spinner-duration',
      fallback: '1.2s',
      description: 'Duration of one full rotation.',
    },
  ];

  // ── Code snippets ──────────────────────────────────────────────────────
  basicBarCode = `<kin-progress-bar [value]="65"></kin-progress-bar>

<!-- With label -->
<kin-progress-bar [value]="65" label="Uploading…" [showLabel]="true"></kin-progress-bar>`;

  colorsBarCode = `<kin-progress-bar color="primary"   [value]="80" label="Primary"   [showLabel]="true"></kin-progress-bar>
<kin-progress-bar color="secondary" [value]="60" label="Secondary" [showLabel]="true"></kin-progress-bar>
<kin-progress-bar color="success"   [value]="90" label="Success"   [showLabel]="true"></kin-progress-bar>
<kin-progress-bar color="warning"   [value]="45" label="Warning"   [showLabel]="true"></kin-progress-bar>
<kin-progress-bar color="danger"    [value]="30" label="Danger"    [showLabel]="true"></kin-progress-bar>`;

  sizesBarCode = `<kin-progress-bar size="xs" [value]="70"></kin-progress-bar>
<kin-progress-bar size="sm" [value]="70"></kin-progress-bar>
<kin-progress-bar size="md" [value]="70"></kin-progress-bar>
<kin-progress-bar size="lg" [value]="70"></kin-progress-bar>`;

  indeterminateBarCode = `<!-- Indeterminate only -->
<kin-progress-bar [indeterminate]="true"></kin-progress-bar>

<!-- Striped only (determinate) -->
<kin-progress-bar [value]="60" [striped]="true" color="success"></kin-progress-bar>

<!-- Both -->
<kin-progress-bar [indeterminate]="true" [striped]="true" color="warning"></kin-progress-bar>`;

  basicSpinnerCode = `<kin-spinner></kin-spinner>

<!-- With label -->
<kin-spinner label="Processing…" [showLabel]="true"></kin-spinner>`;

  spinnerColorsCode = `<kin-spinner color="primary"></kin-spinner>
<kin-spinner color="secondary"></kin-spinner>
<kin-spinner color="success"></kin-spinner>
<kin-spinner color="warning"></kin-spinner>
<kin-spinner color="danger"></kin-spinner>
<kin-spinner color="neutral"></kin-spinner>`;

  spinnerSizesCode = `<kin-spinner size="xs"></kin-spinner>
<kin-spinner size="sm"></kin-spinner>
<kin-spinner size="md"></kin-spinner>
<kin-spinner size="lg"></kin-spinner>
<kin-spinner size="xl"></kin-spinner>`;

  spinnerCustomSizeCode = `<kin-spinner [size]="20"></kin-spinner>
<kin-spinner [size]="40"></kin-spinner>
<kin-spinner [size]="80" color="success"></kin-spinner>
<kin-spinner [size]="120" color="secondary" [strokeWidth]="10"></kin-spinner>`;

  spinnerStrokeCode = `<kin-spinner size="lg" [strokeWidth]="1.5"></kin-spinner>
<kin-spinner size="lg"></kin-spinner>
<kin-spinner size="lg" [strokeWidth]="7"></kin-spinner>
<kin-spinner size="lg" color="success" [indeterminate]="false" [value]="70" [strokeWidth]="10"></kin-spinner>`;

  spinnerDeterminateCode = `<kin-spinner [indeterminate]="false" [value]="75" label="75%" [showLabel]="true"></kin-spinner>`;

  isUploading = signal(false);
  uploadProgress = signal(0);

  startUploadProgress() {
    if (this.uploadProgress() >=100) {
      this.uploadProgress.set(0);
    } else {
      this.isUploading.set(true);
      this.updateCounter();
    }
  }

  updateCounter() {
    if (this.uploadProgress() >= 100) {
      this.isUploading.set(false);
      return;
    }
    this.uploadProgress.update((n) => n + 3);
    setTimeout(() => {
      this.updateCounter();
    }, 100);
  }
}
