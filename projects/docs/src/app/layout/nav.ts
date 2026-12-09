export interface NavItem {
  label: string;
  route: string;
  icon?: string;
  isNew?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/** Single source for the sidebar, its filter, and the previous/next links. */
export const NAV_GROUPS: readonly NavGroup[] = [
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
      { label: 'Icon', route: '/components/icon', icon: 'interests' },
      { label: 'Button', route: '/components/button', icon: 'smart_button' },
      { label: 'Badge', route: '/components/badge', icon: 'label' },
      { label: 'Card', route: '/components/card', icon: 'dashboard' },
      { label: 'Chip', route: '/components/chip', icon: 'sell' },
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
      { label: 'Virtual Scroll', route: '/components/virtual-scroll', icon: 'view_list', isNew: true },
      {
        label: 'Infinite Scroll',
        route: '/components/infinite-scroll',
        icon: 'view_stream',
      },
    ],
  },
  {
    label: 'Forms',
    items: [
      { label: 'Input', route: '/components/input', icon: 'text_fields' },
      { label: 'Checkbox', route: '/components/checkbox', icon: 'check_box' },
      { label: 'Switch', route: '/components/switch', icon: 'toggle_on' },
      { label: 'Radio', route: '/components/radio', icon: 'radio_button_checked' },
      { label: 'Button Toggle', route: '/components/button-toggle', icon: 'view_column', isNew: true },
      { label: 'Slider', route: '/components/slider', icon: 'tune', isNew: true },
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

export const NAV_ITEMS: readonly NavItem[] = NAV_GROUPS.flatMap((group) => group.items);
