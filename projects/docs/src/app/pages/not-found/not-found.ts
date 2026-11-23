import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent, RouterLink],
  template: `
    <doc-page title="Page not found" description="No page in the docs lives at this address.">
      <p>Choose a component from the navigation, or go back to the <a routerLink="/">overview</a>.</p>
    </doc-page>
  `,
})
export class NotFoundComponent {}
