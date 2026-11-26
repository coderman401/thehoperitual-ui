import { Component, ChangeDetectionStrategy, ViewEncapsulation, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { ChipComponent } from '@thehoperitual/ui/chip';
import { ProgressBarComponent } from '@thehoperitual/ui/progress';
import { IconComponent } from '@thehoperitual/ui/icon';
import { CodeBlockComponent } from '../../shared/code-block/code-block';

@Component({
  selector: 'doc-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    IconComponent,
    RouterLink,
    ButtonComponent,
    ChipComponent,
    ProgressBarComponent,
    CodeBlockComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePageComponent {
  readonly schematicCode = 'ng add @thehoperitual/ui';
  readonly installCode = 'npm install @thehoperitual/ui';

  readonly answers = ['Bonjour', 'Merci', 'Salut'];
  readonly picked = signal('Bonjour');

  readonly components = [
    { label: 'Button', route: '/components/button', icon: 'smart_button' },
    { label: 'Badge', route: '/components/badge', icon: 'label' },
    { label: 'Card', route: '/components/card', icon: 'dashboard' },
    { label: 'Chip', route: '/components/chip', icon: 'sell' },
    { label: 'Avatar', route: '/components/avatar', icon: 'face' },
    { label: 'Alert', route: '/components/alert', icon: 'notification_important' },
    { label: 'Progress', route: '/components/progress', icon: 'linear_scale' },
    { label: 'Input', route: '/components/input', icon: 'text_fields' },
    { label: 'Select', route: '/components/select', icon: 'arrow_drop_down' },
    { label: 'Checkbox', route: '/components/checkbox', icon: 'check_box' },
    { label: 'Switch', route: '/components/switch', icon: 'toggle_on' },
    { label: 'Radio', route: '/components/radio', icon: 'radio_button_checked' },
    { label: 'Tabs', route: '/components/tabs', icon: 'tab' },
    { label: 'Dialog', route: '/components/dialog', icon: 'open_in_new' },
    { label: 'Toast', route: '/components/toast', icon: 'notifications' },
    { label: 'Tooltip', route: '/components/tooltip', icon: 'info' },
    { label: 'Pagination', route: '/components/pagination', icon: 'last_page' },
  ];
}
