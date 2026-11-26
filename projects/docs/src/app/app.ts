import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SidebarComponent } from './layout/sidebar';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'app-root',
  imports: [IconComponent, RouterOutlet, SidebarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeNav()' },
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  /** Whether the navigation drawer is open. Only has a visible effect below the sidebar breakpoint. */
  protected readonly navOpen = signal(false);

  constructor() {
    const router = inject(Router);
    const subscription = router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.onNavigated());
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  protected toggleNav(): void {
    if (this.navOpen()) {
      this.closeNav();
      return;
    }
    this.navOpen.set(true);
    afterNextRender(
      () => this.document.querySelector<HTMLElement>('#doc-sidebar .sidebar-link-active, #doc-sidebar .sidebar-link')?.focus(),
      { injector: this.injector },
    );
  }

  protected closeNav(): void {
    if (!this.navOpen()) return;
    this.navOpen.set(false);
    this.menuButton().nativeElement.focus();
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.document.getElementById('doc-content')?.focus();
  }

  /** After picking a page from the drawer, the focused link disappears: move focus to the page instead. */
  private onNavigated(): void {
    if (!this.navOpen()) return;
    this.navOpen.set(false);
    this.document.getElementById('doc-content')?.focus();
  }
}
