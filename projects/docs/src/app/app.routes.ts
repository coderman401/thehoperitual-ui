import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.HomePageComponent) },
  {
    path: 'theming',
    loadComponent: () => import('./pages/theme/theming-doc').then((m) => m.ThemingDocComponent),
  },
  {
    path: 'theme-builder',
    loadComponent: () => import('./pages/theme-builder/theme-builder').then((m) => m.ThemeBuilderComponent),
  },
  {
    path: 'components/badge',
    loadComponent: () => import('./pages/badge/badge-doc').then((m) => m.BadgeDocComponent),
  },
  {
    path: 'components/button',
    loadComponent: () => import('./pages/button/button-doc').then((m) => m.ButtonDocComponent),
  },
  {
    path: 'components/card',
    loadComponent: () => import('./pages/card/card-doc').then((m) => m.CardDocComponent),
  },
  {
    path: 'components/chip',
    loadComponent: () => import('./pages/chip/chip-doc').then((m) => m.ChipDocComponent),
  },
  {
    path: 'components/checkbox',
    loadComponent: () => import('./pages/checkbox/checkbox-doc').then((m) => m.CheckboxDocComponent),
  },
  {
    path: 'components/radio',
    loadComponent: () => import('./pages/radio/radio-doc').then((m) => m.RadioDocComponent),
  },
  {
    path: 'components/switch',
    loadComponent: () => import('./pages/switch/switch-doc').then((m) => m.SwitchDocComponent),
  },
  {
    path: 'components/button-toggle',
    loadComponent: () =>
      import('./pages/button-toggle/button-toggle-doc').then((m) => m.ButtonToggleDocComponent),
  },
  {
    path: 'components/slider',
    loadComponent: () => import('./pages/slider/slider-doc').then((m) => m.SliderDocComponent),
  },
  {
    path: 'components/avatar',
    loadComponent: () => import('./pages/avatar/avatar-doc').then((m) => m.AvatarDocComponent),
  },
  {
    path: 'components/input',
    loadComponent: () => import('./pages/input/input-doc').then((m) => m.InputDocComponent),
  },
  {
    path: 'components/tabs',
    loadComponent: () => import('./pages/tabs/tabs-doc').then((m) => m.TabsDocComponent),
  },
  {
    path: 'components/dialog',
    loadComponent: () => import('./pages/dialog/dialog-doc').then((m) => m.DialogDocComponent),
  },
  {
    path: 'components/drawer',
    loadComponent: () => import('./pages/drawer/drawer-doc').then((m) => m.DrawerDocComponent),
  },
  {
    path: 'components/sidenav',
    loadComponent: () => import('./pages/sidenav/sidenav-doc').then((m) => m.SidenavDocComponent),
  },
  {
    path: 'components/menu',
    loadComponent: () => import('./pages/menu/menu-doc').then((m) => m.MenuDocComponent),
  },
  {
    path: 'components/dropdown',
    loadComponent: () => import('./pages/dropdown/dropdown-doc').then((m) => m.DropdownDocComponent),
  },
  {
    path: 'components/table',
    loadComponent: () => import('./pages/table/table-doc').then((m) => m.TableDocComponent),
  },
  {
    path: 'components/list',
    loadComponent: () => import('./pages/list/list-doc').then((m) => m.ListDocComponent),
  },
  {
    path: 'components/virtual-scroll',
    loadComponent: () =>
      import('./pages/virtual-scroll/virtual-scroll-doc').then((m) => m.VirtualScrollDocComponent),
  },
  {
    path: 'components/infinite-scroll',
    loadComponent: () =>
      import('./pages/infinite-scroll/infinite-scroll-doc').then((m) => m.InfiniteScrollDocComponent),
  },

  {
    path: 'components/confirm-dialog',
    loadComponent: () => import('./pages/confirm-dialog/confirm-dialog-doc').then((m) => m.ConfirmDialogDocComponent),
  },
  {
    path: 'components/bottomsheet',
    loadComponent: () => import('./pages/bottomsheet/bottomsheet-doc').then((m) => m.BottomSheetDocComponent),
  },
  {
    path: 'components/tooltip',
    loadComponent: () => import('./pages/tooltip/tooltip-doc').then((m) => m.TooltipDocComponent),
  },
  {
    path: 'components/alert',
    loadComponent: () => import('./pages/alert/alert-doc').then((m) => m.AlertDocComponent),
  },
  {
    path: 'components/toast',
    loadComponent: () => import('./pages/toast/toast-doc').then((m) => m.ToastDocComponent),
  },
  {
    path: 'components/select',
    loadComponent: () => import('./pages/select/select-doc').then((m) => m.SelectDocComponent),
  },
  {
    path: 'components/accordion',
    loadComponent: () => import('./pages/accordion/accordion-doc').then((m) => m.AccordionDocComponent),
  },
  {
    path: 'components/breadcrumb',
    loadComponent: () => import('./pages/breadcrumb/breadcrumb-doc').then((m) => m.BreadcrumbDocComponent),
  },
  {
    path: 'components/pagination',
    loadComponent: () => import('./pages/pagination/pagination-doc').then((m) => m.PaginationDocComponent),
  },
  {
    path: 'components/carousel',
    loadComponent: () => import('./pages/carousel/carousel-doc').then((m) => m.CarouselDocComponent),
  },
  {
    path: 'components/progress',
    loadComponent: () => import('./pages/progress/progress-doc').then((m) => m.ProgressDocComponent),
  },
  {
    path: 'components/skeleton',
    loadComponent: () => import('./pages/skeleton/skeleton-doc').then((m) => m.SkeletonDocComponent),
  },
  {
    path: 'components/block-ui',
    loadComponent: () => import('./pages/block-ui/block-ui-doc').then((m) => m.BlockUIDocComponent),
  },
  {
    path: 'components/divider',
    loadComponent: () => import('./pages/divider/divider-doc').then((m) => m.DividerDocComponent),
  },
  {
    path: 'components/icon',
    loadComponent: () => import('./pages/icon/icon-doc').then((m) => m.IconDocComponent),
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
  },
];
