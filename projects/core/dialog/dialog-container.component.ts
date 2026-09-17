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
import { KIN_DIALOG_FULL_CONFIG } from './dialog-tokens';

@Component({
  selector: 'kin-dialog-container',
  imports: [CdkPortalOutlet],
  template: `
    <div #outletHost class="kin-dialog-outlet">
      <ng-template cdkPortalOutlet></ng-template>
    </div>
  `,
  styleUrl: './dialog.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cdk-dialog-container kin-dialog-container',
    '[class.kin-dialog--open]': 'isOpen()',
    '[class.kin-dialog--closing]': 'isClosing()',
  },
})
export class KinDialogContainerComponent extends CdkDialogContainer {
  config = inject(KIN_DIALOG_FULL_CONFIG, { optional: true }) as any;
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
