import { Component, ChangeDetectionStrategy, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'doc-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 
    class: 'doc-page',
    '[attr.title]': 'null'
  },
  templateUrl: './doc-page.html',
  styleUrl: './doc-page.scss',
})
export class DocPageComponent {
  pageTitle = input.required<string>({ alias: 'title' });
  description = input('');
}
