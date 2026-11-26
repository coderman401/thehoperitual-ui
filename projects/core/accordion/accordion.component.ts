import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  inject,
  input,
} from '@angular/core';
import { AccordionGroup, AccordionPanel, AccordionTrigger } from '@angular/aria/accordion';
import { IconComponent } from '@thehoperitual/ui/icon';

export type AccordionVariant = 'outlined' | 'elevated';

export interface AccordionHeaderContext {
  readonly expanded: boolean;
}

@Component({
  selector: 'kin-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    { directive: AccordionGroup, inputs: ['multiExpandable', 'disabled', 'softDisabled', 'wrap'] },
  ],
  host: {
    '[attr.data-variant]': 'variant()',
  },
  template: '<ng-content />',
  styleUrl: './accordion.component.scss',
})
export class KinAccordionComponent {
  readonly variant = input<AccordionVariant>('outlined');
}

@Component({
  selector: 'button[kin-accordion-trigger]',
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: AccordionTrigger,
      inputs: ['panel', 'disabled', 'expanded', 'id'],
      outputs: ['expandedChange'],
    },
  ],
  host: {
    type: 'button',
    // Let the native button commit on click so dragging away cancels the press.
    '(pointerdown)': '$event.stopPropagation()',
    '(click)': 'trigger.toggle()',
  },
  template: `
    <span class="kin-accordion-label">
      @if (headerTemplate(); as header) {
        <ng-container
          [ngTemplateOutlet]="header"
          [ngTemplateOutletContext]="{ expanded: trigger.expanded() }"
        />
      } @else {
        <ng-content />
      }
    </span>
    <kin-icon class="kin-accordion-chevron">expand_more</kin-icon>
  `,
})
export class KinAccordionTriggerComponent {
  readonly headerTemplate = input<TemplateRef<AccordionHeaderContext>>();
  protected readonly trigger = inject(AccordionTrigger);
}

@Component({
  selector: 'kin-accordion-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: AccordionPanel, inputs: ['id'] }],
  host: {
    '[class.kin-accordion-panel-open]': 'panel.visible()',
    '(keydown)': 'keepPanelKeys($event)',
  },
  template: `
    <div class="kin-accordion-panel-clip">
      <div class="kin-accordion-panel-content"><ng-content /></div>
    </div>
  `,
})
export class KinAccordionPanelComponent {
  protected readonly panel = inject(AccordionPanel);

  // Angular Aria 21 listens for these keys on the entire group. Panel content
  // keeps its native defaults, including Space and Enter on controls.
  protected keepPanelKeys(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowDown':
      case 'Home':
      case 'End':
      case ' ':
      case 'Enter':
        event.stopPropagation();
    }
  }
}
