import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { CdkDialogContainer } from '@angular/cdk/dialog';
import { CdkPortalOutlet } from '@angular/cdk/portal';

@Component({
  selector: 'kin-drawer-container',
  imports: [CdkPortalOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-drawer__container' },
  template: '<ng-template cdkPortalOutlet />',
  styleUrl: './drawer.component.scss',
})
export class KinDrawerContainerComponent extends CdkDialogContainer {}
