import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export interface CssToken {
  name: string;
  /**
   * @deprecated fallback option is deprecated and will be removed
   */
  fallback?: string; // not required
  description: string;
}

@Component({
  selector: 'doc-css-token-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'doc-css-token-table' },
  template: `
    <div class="css-token-table-container">
      <h4 class="css-token-table-title">{{ label() }}</h4>
      <p class="css-token-table-desc">
        Override these CSS custom properties on a host element or a custom CSS class
        to customize the component without modifying the global theme.
      </p>
      <div class="css-token-table-wrapper">
        <table class="css-token-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            @for (token of tokens(); track token.name) {
              <tr>
                <td><code>{{ token.name }}</code></td>
                <td>{{ token.description }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .doc-css-token-table { display: block; margin: 1rem 0; }
    .css-token-table-title { margin: 0 0 var(--space-2); font-size: var(--font-size-md); font-weight: var(--font-weight-bold); color: var(--kin-color-on-surface); }
    .css-token-table-desc { margin: 0 0 var(--space-3); font-size: var(--font-size-xs); color: var(--kin-color-on-surface-variant); line-height: var(--line-height-normal); }
    .css-token-table-wrapper { border-radius: var(--radius-base); border: var(--kin-hairline) solid var(--kin-color-outline-variant); overflow-x: auto; }
    .css-token-table { width: 100%; border-collapse: collapse; font-size: var(--font-size-xs); }
    .css-token-table th, .css-token-table td { padding: var(--space-3) var(--space-4); text-align: left; border-bottom: var(--kin-hairline) solid var(--kin-color-outline-variant); }
    .css-token-table th { font-weight: var(--font-weight-bold); color: var(--kin-color-on-surface-variant); background: var(--kin-color-surface-muted); white-space: nowrap; }
    .css-token-table td { color: var(--kin-color-on-surface); }
    .css-token-table tbody tr:last-child td { border-bottom: none; }
    .css-token-table tbody tr:hover { background: var(--kin-color-surface-hover); }
    .css-token-table code { padding: var(--space-0) var(--space-2); border-radius: var(--radius-inner); background: var(--kin-color-primary-subtle); color: var(--kin-color-primary-contrast); font-family: 'SF Mono', 'Fira Code', ui-monospace, monospace; font-size: var(--font-size-xs); letter-spacing: 0; white-space: pre-wrap; }
  `],
})
export class DocCssTokenTableComponent {
  label = input('CSS Custom Properties');
  tokens = input.required<CssToken[]>();
}
