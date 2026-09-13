import { Component, ChangeDetectionStrategy, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'doc-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'doc-page' },
  templateUrl: './doc-page.html',
  styleUrl: './doc-page.scss',
})
export class DocPageComponent {
  title = input.required<string>();
  description = input('');
}
