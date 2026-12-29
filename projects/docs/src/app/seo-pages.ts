export const DOCS_ORIGIN = 'https://thehoperitual-ui.web.app';
export const SITE_NAME = 'The Hope Ritual UI';
export const PACKAGE_NAME = '@thehoperitual/ui';

interface PageMetadata {
  title: string;
  description: string;
  indexable?: false;
}

export const SEO_PAGES: Readonly<Record<string, PageMetadata>> = {
  '': {
    title: 'Angular UI component library',
    description: 'Build with The Hope Ritual UI, a standalone component library for Angular 21.2. Install @thehoperitual/ui with ng add or npm install, then explore components and customize light and dark themes.',
  },
  theming: {
    title: 'Customize The Hope Ritual UI themes',
    description: 'Customize The Hope Ritual UI with theme presets, fonts, light and dark modes, and CSS design tokens in Angular.',
  },
  'theme-builder': {
    title: 'Angular theme builder',
    description: 'Generate and preview a The Hope Ritual UI light and dark palette, check semantic color contrast, and export theme CSS for your Angular app.',
  },
  'components/accordion': { title: 'Angular Accordion', description: 'Build expandable sections with The Hope Ritual UI Accordion. See trigger and panel imports, keyboard behavior, and Angular examples.' },
  'components/alert': { title: 'Angular Alert', description: 'Display status messages with The Hope Ritual UI Alert. Explore semantic variants, dismissible alerts, and live-region behavior.' },
  'components/avatar': { title: 'Angular Avatar', description: 'Display user images, initials, and fallback content with The Hope Ritual UI Avatar. See size variants and component inputs.' },
  'components/badge': { title: 'Angular Badge', description: 'Attach counts and status indicators with the The Hope Ritual UI Badge directive. See position, color, and accessibility examples.' },
  'components/block-ui': { title: 'Angular Block UI', description: 'Show a loading or busy state over an Angular view with The Hope Ritual UI Block UI. See target, message, and overlay examples.' },
  'components/bottomsheet': { title: 'Angular Bottom Sheet', description: 'Open an accessible bottom sheet from an Angular component. See The Hope Ritual UI service imports, sheet configuration, data, and close results.' },
  'components/button': { title: 'Angular Button', description: 'Style native buttons and links with The Hope Ritual UI. See Angular imports, variants, icon buttons, and disabled states.' },
  'components/card': { title: 'Angular Card', description: 'Group related content using The Hope Ritual UI Card. See card layouts, slots, style variants, and Angular examples.' },
  'components/checkbox': { title: 'Angular Checkbox', description: 'Use The Hope Ritual UI Checkbox with reactive forms, ngModel, Angular Signal Forms, or a checked signal. See native labeling and mixed states.' },
  'components/chip': { title: 'Angular Chip', description: 'Use The Hope Ritual UI chips for tags, removable items, and selection. See Angular inputs, events, and style variants.' },
  'components/confirm-dialog': { title: 'Angular Confirm Dialog', description: 'Ask users to confirm an action with The Hope Ritual UI Confirm Dialog. See service usage, appearance options, and confirmation results.' },
  'components/dialog': { title: 'Angular Dialog', description: 'Open modal dialogs with the The Hope Ritual UI Angular service. See headers, actions, data injection, sizing, and close results.' },
  'components/divider': { title: 'Angular Divider', description: 'Separate sections with horizontal or vertical The Hope Ritual UI dividers. See labels, spacing, and Angular usage examples.' },
  'components/drawer': { title: 'Angular Drawer', description: 'Slide a temporary panel in from the side of an Angular app with The Hope Ritual UI Drawer. See sides, sizes, scrolling content, results, and focus handling.' },
  'components/sidenav': { title: 'Angular Sidenav', description: 'Build an Angular app sidebar with The Hope Ritual UI Sidenav. See sidebar, floating and inset variants, an icon rail, off canvas, open on hover, and small screens.' },
  'components/menu': { title: 'Angular Menu', description: 'Open a list of actions from a button with The Hope Ritual UI Menu. See nested menus, icons, shortcuts, groups, positions, and keyboard support.' },
  'components/dropdown': { title: 'Angular Dropdown', description: 'Attach a connected popup to an Angular trigger with The Hope Ritual UI Dropdown. See positioning, triggers, and dismissal options.' },
  'components/icon': { title: 'Angular Icon', description: 'Render Material Symbols Rounded with kin-icon. See Angular imports, font setup, semantic colors, sizes, and accessible names.' },
  'components/infinite-scroll': { title: 'Angular Infinite Scroll', description: 'Load more content as users reach the end of an Angular list. See The Hope Ritual UI events, thresholds, and loading states.' },
  'components/input': { title: 'Angular Input and Form Field', description: 'Build labeled Angular inputs with The Hope Ritual UI. See validation, prefix and suffix slots, and reactive and signal form bindings.' },
  'components/list': { title: 'Angular List', description: 'Display structured rows with The Hope Ritual UI List. See Angular list examples, item layouts, and slots.' },
  'components/pagination': { title: 'Angular Pagination', description: 'Navigate paged content with The Hope Ritual UI Pagination. See page state, limits, events, disabled states, and Angular examples.' },
  'components/progress': { title: 'Angular Progress', description: 'Show determinate and indeterminate progress with The Hope Ritual UI. See Angular examples, display variants, and accessible labels.' },
  'components/radio': { title: 'Angular Radio Group', description: 'Build mutually exclusive choices using native radio inputs and The Hope Ritual UI. See group labeling and four Angular binding modes.' },
  'components/select': { title: 'Angular Select', description: 'Build a searchable single or multi-select with The Hope Ritual UI. See Angular form bindings, option groups, and keyboard behavior.' },
  'components/skeleton': { title: 'Angular Skeleton', description: 'Reserve space while content loads with The Hope Ritual UI Skeleton. See shape variants, animation settings, and Angular examples.' },
  'components/slider': { title: 'Angular Slider', description: 'Pick a number or a low and high range with The Hope Ritual UI Slider, built on native range inputs. See Angular form bindings, steps and tick marks.' },
  'components/button-toggle': { title: 'Angular Button Toggle', description: 'Build a joined row of options with one or several selected using The Hope Ritual UI Button Toggle. See outlined and elevated variants and Angular form bindings.' },
  'components/switch': { title: 'Angular Switch', description: 'Build an on/off setting backed by a native checkbox with The Hope Ritual UI Switch. See Angular form bindings and disabled states.' },
  'components/table': { title: 'Angular Table', description: 'Present rows and columns with The Hope Ritual UI Table. See column templates, sorting, pagination, and Angular usage examples.' },
  'components/tabs': { title: 'Angular Tabs', description: 'Organize panels with The Hope Ritual UI Tabs built on Angular Aria. See tab list imports, keyboard navigation, and active state.' },
  'components/toast': { title: 'Angular Toast', description: 'Show transient notifications with the The Hope Ritual UI Toast service. See semantic types, durations, and dismissal behavior.' },
  'components/tooltip': { title: 'Angular Tooltip', description: 'Add supporting text to focusable controls with The Hope Ritual UI Tooltip. See trigger modes, placement, delay, and keyboard dismissal.' },
  'components/virtual-scroll': { title: 'Angular Virtual Scroll', description: 'Render large collections using The Hope Ritual UI Virtual Scroll and Angular CDK. See viewport sizing and item template examples.' },
  'components/breadcrumb': { title: 'Angular Breadcrumb', description: 'Show the path to the current page with The Hope Ritual UI Breadcrumb. See custom separators, item templates, Angular router links and collapsed levels.' },
  'components/carousel': { title: 'Carousel preview', description: 'Carousel documentation is planned.', indexable: false },
  '404': { title: 'Page not found', description: 'The requested The Hope Ritual UI documentation page could not be found.', indexable: false },
};
