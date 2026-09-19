import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@kinetic-ui/core/tabs';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { KinToastService } from '@kinetic-ui/core/toast';
import { KinAlertColor } from '@kinetic-ui/core/alert';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    ButtonComponent,
  ],
  templateUrl: './toast-doc.html',
})
export class ToastDocComponent {
  private toast = inject(KinToastService);
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-toast-border-radius', fallback: 'var(--radius-xs)',    description: 'Border radius of each toast card.' },
    { name: '--kin-toast-shadow',        fallback: 'var(--shadow-md)',     description: 'Box shadow of each toast card.' },
    { name: '--kin-toast-width',         fallback: '24rem',                description: 'Width of the toast container column.' },
    { name: '--kin-toast-stack-gap',     fallback: '0.75rem',              description: 'Gap between stacked toasts.' },
    { name: '--kin-toast-z-index',       fallback: 'var(--z-toast)',       description: 'z-index of the toast region.' },
    { name: '--kin-toast-enter-duration',fallback: 'var(--duration-slow)', description: 'Duration of the entry animation.' },
    { name: '--kin-toast-exit-duration', fallback: 'var(--duration-slow)', description: 'Duration of the exit animation.' },
  ];

  serviceMethods: ApiProperty[] = [
    {
      name: 'show(message, config?)',
      type: 'KinToastRef',
      default: '-',
      description: 'Shows a generic toast with the given message and configuration.',
    },
    {
      name: 'success(message, config?)',
      type: 'KinToastRef',
      default: '-',
      description: 'Shows a success toast.',
    },
    {
      name: 'error(message, config?)',
      type: 'KinToastRef',
      default: '-',
      description: 'Shows an error toast.',
    },
    {
      name: 'warning(message, config?)',
      type: 'KinToastRef',
      default: '-',
      description: 'Shows a warning toast.',
    },
    {
      name: 'info(message, config?)',
      type: 'KinToastRef',
      default: '-',
      description: 'Shows an info toast.',
    },
  ];

  configProperties: ApiProperty[] = [
    {
      name: 'title',
      type: 'string',
      default: "''",
      description: 'Optional bold title displayed above the toast message.',
    },
    {
      name: 'position',
      type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'center'",
      default: "'top-right'",
      description: 'Screen position for the toast.',
    },
    {
      name: 'mode',
      type: "'stacked' | 'expanded'",
      default: "'stacked'",
      description:
        "Layout mode. 'stacked' collapses toasts into a deck; 'expanded' always shows them all.",
    },
    {
      name: 'stackGap',
      type: 'string',
      default: "'0.75rem'",
      description: 'Gap between toasts when the stack is expanded on hover.',
    },
    {
      name: 'stackVisibleLimit',
      type: 'number',
      default: '3',
      description: 'Max visible toasts in a stack (1–8). Oldest are hidden when exceeded.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '3000',
      description: 'Auto-dismiss in ms. 0 = infinite. Timer pauses on hover.',
    },
    {
      name: 'width',
      type: 'string',
      default: "'24rem'",
      description: 'Fixed width of the toast card.',
    },
    {
      name: 'dismissible',
      type: 'boolean',
      default: 'true',
      description: 'Whether the toast shows a close button.',
    },
    {
      name: 'closeIcon',
      type: 'boolean',
      default: 'true',
      description: 'Whether to render the close icon.',
    },
    {
      name: 'color',
      type: 'KinAlertColor',
      default: "'neutral'",
      description: 'Semantic color of the toast.',
    },
  ];

  refProperties: ApiProperty[] = [
    {
      name: 'id',
      type: 'string',
      default: '-',
      description: 'Unique identifier of the toast.',
    },
    {
      name: 'dismiss()',
      type: 'void',
      default: '-',
      description: 'Programmatically close the toast.',
    },
    {
      name: 'afterDismissed$',
      type: 'Observable<void>',
      default: '-',
      description: 'Emits when the toast is dismissed.',
    },
  ];

  usageCode = `import { KinToastService } from '@kinetic-ui/core/toast';

@Component({ ... })
export class MyComponent {
  private toast = inject(KinToastService);

  showSuccess() {
    this.toast.success('Your account is now ready.', {
      title: 'Account Activated'
    });
  }

  showError() {
    this.toast.error('Something went wrong.', {
      title: 'Error',
      duration: 0  // stays until dismissed
    });
  }
}`;

  positionCode = `// Top positions slide in from above
this.toast.success('Saved!', { position: 'top-left' });
this.toast.info('Info',      { position: 'top-center' });
this.toast.warning('Warn',   { position: 'top-right' });

// Bottom positions slide in from below
this.toast.error('Error',    { position: 'bottom-left' });
this.toast.show('Contrast',   { position: 'bottom-center', color: 'contrast' });
this.toast.show('Neutral',   { position: 'bottom-right' });`;

  stackedCode = `// Stacked mode (default): toasts stack and expand on hover
this.toast.success('Message 1', { mode: 'stacked', stackVisibleLimit: 3 });
this.toast.info('Message 2',    { mode: 'stacked', stackVisibleLimit: 3 });
this.toast.warning('Message 3', { mode: 'stacked', stackVisibleLimit: 3 });

// Expanded mode: all toasts always visible
this.toast.info('Always visible', { mode: 'expanded' });`;

  counter = 0;

  // ── Demo triggers ─────────────────────────────────────────

  triggerSuccess() {
    this.counter++;
    this.toast.success('Your account is now ready.', {
      title: 'Account Activated --- ' + this.counter,
      duration: 500000,
    });
  }

  triggerError() {
    this.toast.error('Something went wrong.', { title: 'Error', duration: 0 });
  }

  triggerInfo() {
    this.toast.info('Upgrade now and save 5%.', { title: 'Special Offer' });
  }

  triggerWarning() {
    this.toast.warning('Your subscription is about to expire.', { title: 'Warning' });
  }

  triggerNeutral() {
    this.toast.show('Processing may take a few moments.', { title: 'Processing' });
  }

  triggerContrast() {
    this.toast.show("You're currently in contrast mode.", {
      color: 'contrast',
      position: 'bottom-center',
      title: 'Contrast',
    });
  }

  // Position demos
  triggerTopLeft() {
    this.toast.success('Top Left!', { position: 'top-left', title: 'Position' });
  }
  triggerTopCenter() {
    this.toast.info('Top Center!', { position: 'top-center', title: 'Position' });
  }
  triggerBottomLeft() {
    this.toast.warning('Bottom Left!', { position: 'bottom-left', title: 'Position' });
  }
  triggerBottomCenter() {
    this.toast.show('Bottom Center!', {
      position: 'bottom-center',
      color: 'contrast',
      title: 'Position',
    });
  }
  triggerBottomRight() {
    this.toast.error('Bottom Right!', { position: 'bottom-right', title: 'Position' });
  }

  // Stack demos
  private stackCounter = 0;
  triggerStackedBurst() {
    const colors = ['success', 'secondary', 'warning', 'error', 'info'] as KinAlertColor[];
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.stackCounter++;
        const color = colors[i % colors.length]!;
        this.toast.show(`Stacked toast #${this.stackCounter}`, {
          color,
          title: `Toast ${this.stackCounter}`,
          mode: 'stacked',
          stackVisibleLimit: 3,
          duration: 8000,
        });
      }, i * 200);
    }
  }

  triggerExpandedBurst() {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        this.toast.info(`Expanded toast ${i + 1}`, {
          title: 'Expanded Mode',
          mode: 'expanded',
          position: 'bottom-right',
          duration: 6000,
        });
      }, i * 200);
    }
  }

  stylingCode = `/* Wider toasts with a more rounded look */
:root {
  --kin-toast-width:         28rem;
  --kin-toast-border-radius: var(--radius-md);
  --kin-toast-stack-gap:     1rem;
}`;
}
