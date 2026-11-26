import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { CodeBlockComponent } from '../code-block/code-block';

/** The four ways a form control can be bound, one snippet each. */
export interface BindingSnippets {
  templateDriven: string;
  reactive: string;
  signalForms: string;
  signalModel: string;
}

@Component({
  selector: 'doc-binding-code',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [KinTabsComponent, KinTabListComponent, KinTabComponent, KinTabPanelComponent, CodeBlockComponent],
  template: `
    <kin-tabs>
      <kin-tab-list variant="segmented" size="sm" aria-label="Binding style" [(selectedTab)]="active">
        <button kin-tab value="template">Template-driven</button>
        <button kin-tab value="reactive">Reactive</button>
        <button kin-tab value="signal-forms">Signal forms</button>
        <button kin-tab value="model">Signal model</button>
      </kin-tab-list>
      <kin-tab-panel value="template">
        <doc-code-block [code]="snippets().templateDriven" language="typescript"></doc-code-block>
      </kin-tab-panel>
      <kin-tab-panel value="reactive">
        <doc-code-block [code]="snippets().reactive" language="typescript"></doc-code-block>
      </kin-tab-panel>
      <kin-tab-panel value="signal-forms">
        <doc-code-block [code]="snippets().signalForms" language="typescript"></doc-code-block>
      </kin-tab-panel>
      <kin-tab-panel value="model">
        <doc-code-block [code]="snippets().signalModel" language="typescript"></doc-code-block>
      </kin-tab-panel>
    </kin-tabs>
  `,
})
export class BindingCodeComponent {
  snippets = input.required<BindingSnippets>();
  protected readonly active = signal('template');
}
