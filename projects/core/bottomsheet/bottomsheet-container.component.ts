import {
  Component,
  ViewEncapsulation,
  inject,
  signal,
  viewChild,
  ElementRef,
  afterRenderEffect,
} from '@angular/core';
import { CdkDialogContainer } from '@angular/cdk/dialog';
import { CdkPortalOutlet } from '@angular/cdk/portal';
import { KIN_BOTTOMSHEET_FULL_CONFIG } from './bottomsheet.service';

@Component({
  selector: 'kin-bottomsheet-container',
  imports: [CdkPortalOutlet],
  template: `
    <div #outletHost class="kin-bottomsheet-outlet">
      <ng-template cdkPortalOutlet></ng-template>
    </div>
  `,
  styleUrl: './bottomsheet.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cdk-dialog-container kin-bottomsheet-container',
    '[class.kin-bottomsheet--open]': 'isOpen()',
    '[class.kin-bottomsheet--closing]': 'isClosing()',
  },
})
export class KinBottomSheetContainerComponent extends CdkDialogContainer {
  config = inject(KIN_BOTTOMSHEET_FULL_CONFIG, { optional: true }) as any;
  isOpen = signal(true);
  isClosing = signal(false);
  private outletHost = viewChild<ElementRef<HTMLElement>>('outletHost');

  constructor() {
    super();
    afterRenderEffect(() => {
      const hostClass = this.config?.hostClass || 'kin-dialog-host';
      const child = this.outletHost()?.nativeElement.firstElementChild;
      console.log(this.outletHost(), child, hostClass);
      if (child && hostClass) {
        child?.classList?.add(hostClass);
      }
    });
  }
}
