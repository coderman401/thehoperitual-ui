import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, contentChildren } from '@angular/core';
import { SidenavComponent } from './sidenav.component';

/** Places a `kin-sidenav` next to the page, and makes the page inert while the sidenav is open over it. */
@Component({
  selector: 'kin-sidenav-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-sidenav-layout' },
  template: `
    <ng-content select="kin-sidenav" />
    <div class="kin-sidenav-layout__page" [attr.inert]="isPageInert() ? '' : null"><ng-content /></div>
  `,
})
export class SidenavLayoutComponent {
  private readonly sidenavs = contentChildren(SidenavComponent);
  protected readonly isPageInert = computed(() => this.sidenavs().some((sidenav) => sidenav.isModal()));
}
