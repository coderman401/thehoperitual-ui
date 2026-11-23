import { Component, ChangeDetectionStrategy, ViewEncapsulation, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BadgeComponent } from '@kinetic-ui/core/badge';
import { ThemeService } from './theme.service';

interface NavGroup {
  label: string;
  items: NavItem[];
}

interface NavItem {
  label: string;
  route: string;
  icon?: string;
  isNew?: boolean;
}

@Component({
  selector: 'doc-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, RouterLinkActive, BadgeComponent],
  host: { class: 'doc-sidebar' },
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  protected readonly theme = inject(ThemeService);

  readonly navGroups: NavGroup[] = [
    {
      label: 'Getting Started',
      items: [
        { label: 'Overview', route: '/', icon: 'home' },
        { label: 'Theming', route: '/theming', icon: 'palette' },
        { label: 'Theme Builder', route: '/theme-builder', icon: 'colorize', isNew: true },
      ],
    },
    {
      label: 'Foundation',
      items: [
        { label: 'Button', route: '/components/button', icon: 'smart_button' },
        { label: 'Badge', route: '/components/badge', icon: 'label' },
        { label: 'Card', route: '/components/card', icon: 'dashboard' },
        { label: 'Chip', route: '/components/chip', icon: 'label' },
        { label: 'Avatar', route: '/components/avatar', icon: 'face', isNew: true },
        { label: 'Alert', route: '/components/alert', icon: 'notification_important' },
        { label: 'Progress', route: '/components/progress', icon: 'linear_scale' },
        { label: 'Skeleton', route: '/components/skeleton', icon: 'texture', isNew: true },
        { label: 'BlockUI', route: '/components/block-ui', icon: 'lock', isNew: true },
        { label: 'Divider', route: '/components/divider', icon: 'horizontal_rule' },
      ],
    },
    {
      label: 'Data',
      items: [
        { label: 'Table', route: '/components/table', icon: 'table_chart' },
        { label: 'List', route: '/components/list', icon: 'list', isNew: true },
        {
          label: 'Infinite Scroll', route: '/components/infinite-scroll', icon: 'view_stream'
        }
      ],
    },
    {
      label: 'Forms',
      items: [
        { label: 'Input', route: '/components/input', icon: 'text_fields' },
        { label: 'Checkbox', route: '/components/checkbox', icon: 'check_box' },
        { label: 'Switch', route: '/components/switch', icon: 'toggle_on' },
        { label: 'Radio', route: '/components/radio', icon: 'radio_button_checked' },
      ],
    },
    {
      label: 'Overlays',
      items: [
        { label: 'Dialog', route: '/components/dialog', icon: 'open_in_new' },
        { label: 'Confirm Dialog', route: '/components/confirm-dialog', icon: 'gpp_maybe' },
        { label: 'BottomSheet', route: '/components/bottomsheet', icon: 'bottom_panel_open' },
        { label: 'Toast', route: '/components/toast', icon: 'notifications' },
        { label: 'Tooltip', route: '/components/tooltip', icon: 'info' },
        { label: 'Dropdown', route: '/components/dropdown', icon: 'arrow_drop_down_circle', isNew: true },
        { label: 'Select', route: '/components/select', icon: 'arrow_drop_down', isNew: true },
      ],
    },
    {
      label: 'Navigation',
      items: [
        { label: 'Tabs', route: '/components/tabs', icon: 'tab' },
        { label: 'Accordion', route: '/components/accordion', icon: 'expand_more' },
        { label: 'Breadcrumb', route: '/components/breadcrumb', icon: 'chevron_right' },
        { label: 'Pagination', route: '/components/pagination', icon: 'last_page' },
        { label: 'Carousel', route: '/components/carousel', icon: 'view_carousel' },
      ],
    },
  ];

  changeTheme(event: Event): void {
    this.theme.setPreset((event.target as HTMLSelectElement).value);
  }
}
