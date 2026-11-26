import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-breadcrumb',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent],
  template: `
    <doc-page title="breadcrumb" description="Coming soon — accessible landmark navigation with separators.">
    </doc-page>
  `,
})
export class BreadcrumbDocComponent {}
