import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent],
  template: `
    <doc-page title="accordion" description="Coming soon — an animated disclosure component for collapsible sections.">
    </doc-page>
  `,
})
export class AccordionDocComponent {}
