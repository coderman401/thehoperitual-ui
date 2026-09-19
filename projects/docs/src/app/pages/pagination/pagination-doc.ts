import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent],
  template: `
    <doc-page title="pagination" description="Coming soon — page navigation with configurable range and boundary pages.">
    </doc-page>
  `,
})
export class PaginationDocComponent {}
