import {
  Component,
  ChangeDetectionStrategy,
  input,
  ViewEncapsulation,
  signal,
} from '@angular/core';
import { CardComponent } from '@kinetic-ui/core/card';
import { ChipComponent } from '@kinetic-ui/core/chip';

@Component({
  selector: 'doc-code-block',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'doc-code-block' },
  templateUrl: './code-block.html',
  styleUrl: './code-block.scss',
  imports: [CardComponent, ChipComponent],
})
export class CodeBlockComponent {
  code = input.required<string>();
  language = input('');
  copied = signal(false);

  copyToClipboard() {
    navigator.clipboard.writeText(this.code()).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }
}
