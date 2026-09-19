import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { KinTooltipDirective } from '@kinetic-ui/core/tooltip';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';

@Component({
  selector: 'doc-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocCssTokenTableComponent, DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    KinTooltipDirective,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
    ImportBlockComponent
  ],
  templateUrl: './tooltip-doc.html',
})
export class TooltipDocComponent {
  activeTab = signal('overview');

  cssTokens: CssToken[] = [
    { name: '--kin-tooltip-border-radius', fallback: 'var(--radius-sm)',            description: 'Border radius of the tooltip balloon.' },
    { name: '--kin-tooltip-background',    fallback: 'var(--kin-color-on-surface)',  description: 'Background color of the tooltip.' },
    { name: '--kin-tooltip-color',         fallback: 'var(--kin-color-surface)',     description: 'Text color of the tooltip.' },
    { name: '--kin-tooltip-shadow',        fallback: 'var(--shadow-md)',             description: 'Box shadow of the tooltip.' },
    { name: '--kin-tooltip-font-size',     fallback: 'var(--font-size-sm)',          description: 'Font size of the tooltip text.' },
    { name: '--kin-tooltip-padding',       fallback: 'var(--space-2) var(--space-3)',description: 'Padding inside the tooltip.' },
    { name: '--kin-tooltip-max-width',     fallback: '20rem',                        description: 'Maximum width of the tooltip balloon.' },
  ];
  inputs: ApiProperty[] = [
    {
      name: 'kinTooltip',
      type: 'string',
      default: "''",
      description: 'The text to display inside the tooltip.',
    },
    {
      name: 'position',
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "'top'",
      description: 'The preferred position of the tooltip relative to the trigger element.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the tooltip text and padding.',
    },
    {
      name: 'showDelay',
      type: 'number',
      default: '0',
      description: 'Delay in milliseconds before showing the tooltip.',
    },
    {
      name: 'hideDelay',
      type: 'number',
      default: '0',
      description: 'Delay in milliseconds before hiding the tooltip.',
    },
    {
      name: 'tooltipEvent',
      type: "'hover' | 'focus' | 'both'",
      default: "'both'",
      description: 'Which events should trigger the tooltip.',
    },
    {
      name: 'tooltipClass',
      type: 'string',
      default: "''",
      description: 'Custom CSS class to apply to the tooltip panel.',
    }
  ];

  basicCode = `<button kinButton kinTooltip="This is a basic tooltip">Hover me</button>`;

  positionCode = `<button kinButton kinTooltip="Top tooltip" position="top">Top</button>
<button kinButton kinTooltip="Bottom tooltip" position="bottom">Bottom</button>
<button kinButton kinTooltip="Left tooltip" position="left">Left</button>
<button kinButton kinTooltip="Right tooltip" position="right">Right</button>`;

  delayCode = `<button kinButton kinTooltip="Slow to appear" [showDelay]="1000">1s Show Delay</button>
<button kinButton kinTooltip="Slow to disappear" [hideDelay]="1000">1s Hide Delay</button>`;

  sizeCode = `<button kinButton kinTooltip="Small tooltip" size="sm">Small</button>
<button kinButton kinTooltip="Medium tooltip" size="md">Medium</button>
<button kinButton kinTooltip="Large tooltip" size="lg">Large</button>`;

  eventCode = `<button kinButton kinTooltip="Triggers on Hover" tooltipEvent="hover">Hover Only</button>
<button kinButton kinTooltip="Triggers on Focus" tooltipEvent="focus">Focus Only</button>
<button kinButton kinTooltip="Triggers on Both" tooltipEvent="both">Hover & Focus</button>`;
  stylingCode = `/* Custom brand tooltip */
.my-tooltip-trigger {
  --kin-tooltip-background:    var(--kin-color-primary);
  --kin-tooltip-color:         var(--kin-color-on-primary);
  --kin-tooltip-border-radius: var(--radius-xs);
}`;
}
