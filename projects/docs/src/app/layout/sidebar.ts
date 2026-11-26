import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HOPE_RITUAL_UI_VERSION } from '@thehoperitual/ui';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { NAV_GROUPS, NavGroup } from './nav';
import { ThemeService } from './theme.service';
import { IconComponent } from '@thehoperitual/ui/icon';

@Component({
  selector: 'doc-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [IconComponent, RouterLink, RouterLinkActive, BadgeComponent],
  host: { class: 'doc-sidebar' },
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly version = HOPE_RITUAL_UI_VERSION;
  private readonly router = inject(Router);

  protected readonly query = signal('');

  /** Nav groups narrowed to the items whose label contains the filter text. */
  protected readonly navGroups = computed<NavGroup[]>(() => {
    const text = this.query().trim().toLowerCase();
    if (!text) return [...NAV_GROUPS];
    return NAV_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.toLowerCase().includes(text)),
    })).filter((group) => group.items.length > 0);
  });

  protected readonly resultCount = computed(() => this.navGroups().reduce((total, group) => total + group.items.length, 0));

  protected onFilter(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  /** Enter opens the first match. */
  protected openFirstMatch(): void {
    const first = this.navGroups()[0]?.items[0];
    if (first) void this.router.navigateByUrl(first.route);
  }

  protected changeTheme(event: Event): void {
    this.theme.setPreset((event.target as HTMLSelectElement).value);
  }
}
