import { Component, ChangeDetectionStrategy, input, ViewEncapsulation } from '@angular/core';
import { CodeBlockComponent } from "../shared/code-block/code-block";

@Component({
  selector: 'doc-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'doc-page' },
  templateUrl: './doc-page.html',
  styleUrl: './doc-page.scss',
  imports: [CodeBlockComponent],
})
export class DocPageComponent {
  title = input.required<string>();
  description = input('');
  importPath = input('');
  importComponent = input('...');
}
