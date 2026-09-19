import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent],
  template: `
    <doc-page title="select" description="Coming soon — a searchable dropdown with full CVA support.">
    </doc-page>
  `,
})
export class SelectDocComponent {}
