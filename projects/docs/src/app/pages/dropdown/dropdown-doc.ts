import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { DocPageComponent } from '../../layout/doc-page';
import { KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent } from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { KinDropdownDirective } from '@kinetic-ui/core/dropdown';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Component({
  selector: 'doc-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent, KinTabsComponent, KinTabListComponent, KinTabComponent, 
    KinTabPanelComponent, CodeBlockComponent, ApiTableComponent, ImportBlockComponent, 
    DocCssTokenTableComponent, KinDropdownDirective, ButtonComponent
  ],
  templateUrl: './dropdown-doc.html',
})
export class DropdownDocComponent {
  activeTab = signal('overview');

  inputs: ApiProperty[] = [
    {
      name: 'kinDropdown',
      type: 'TemplateRef<unknown>',
      default: '',
      description: 'The template containing the content to show inside the dropdown panel.',
    },
    {
      name: 'position',
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "'bottom'",
      description: 'Preferred position of the dropdown relative to the trigger element.',
    },
    {
      name: 'trigger',
      type: "'click' | 'hover'",
      default: "'click'",
      description: 'What user action triggers the dropdown.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the dropdown trigger.',
    },
    {
      name: 'closeOnOutsideClick',
      type: 'boolean',
      default: 'true',
      description: 'Whether the dropdown should close when clicking outside of it (only applies to click trigger).',
    },
    {
      name: 'panelClass',
      type: 'string',
      default: "''",
      description: 'Custom CSS class to apply to the overlay panel for styling.',
    }
  ];

  outputs: ApiProperty[] = [
    {
      name: 'opened',
      type: 'void',
      default: '',
      description: 'Emitted when the dropdown opens.',
    },
    {
      name: 'closed',
      type: 'void',
      default: '',
      description: 'Emitted when the dropdown closes.',
    }
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-dropdown-background', fallback: 'var(--kin-color-surface-container)', description: 'Background color of the dropdown panel.' },
    { name: '--kin-dropdown-border-radius', fallback: 'var(--radius-md)', description: 'Border radius of the panel.' },
    { name: '--kin-dropdown-border-color', fallback: 'var(--kin-color-outline-variant)', description: 'Border color of the panel.' },
    { name: '--kin-dropdown-shadow', fallback: 'var(--shadow-lg)', description: 'Box shadow applied to the panel.' },
    { name: '--kin-dropdown-min-width', fallback: '200px', description: 'Minimum width of the panel.' },
  ];

  basicCode = `<!-- Define the content template -->
<ng-template #myDropdown>
  <div style="padding: 16px;">
    <h4>Profile</h4>
    <p>View your profile details here.</p>
  </div>
</ng-template>

<!-- Attach the template to a trigger element -->
<button kin-btn [kinDropdown]="myDropdown">Click me</button>`;

  positionsCode = `<button kin-btn [kinDropdown]="menu" position="top">Top</button>
<button kin-btn [kinDropdown]="menu" position="bottom">Bottom</button>
<button kin-btn [kinDropdown]="menu" position="left">Left</button>
<button kin-btn [kinDropdown]="menu" position="right">Right</button>`;

  hoverCode = `<button kin-btn variant="outline" [kinDropdown]="menu" trigger="hover">Hover me</button>`;
}
