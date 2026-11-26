import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from "@angular/core";
import { CodeBlockComponent } from "../code-block/code-block";

@Component({
  selector: 'doc-import-block',
  templateUrl: './import-block.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'doc-code-block' },
  imports: [CodeBlockComponent],
})

export class ImportBlockComponent {
  importComponent = input<string | string[]>();
  importPath = input<string>();
}

