import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';

@Component({
  selector: 'doc-carousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocPageComponent],
  template: `
    <doc-page title="carousel" description="Coming soon — a swipeable slide component with keyboard support.">
    </doc-page>
  `,
})
export class CarouselDocComponent {}
