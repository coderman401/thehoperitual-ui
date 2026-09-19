import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export interface CssToken {
  name: string;
  fallback: string;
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
              <!-- <th>Default Fallback</th> -->
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            @for (token of tokens(); track token.name) {
              <tr>
                <td><code>{{ token.name }}</code></td>
                <!-- <td><code>{{ token.fallback }}</code></td> -->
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
    .css-token-table-title { margin: 0 0 0.375rem; font-size: 0.9375rem; font-weight: 600; color: var(--kin-color-on-surface); }
    .css-token-table-desc { margin: 0 0 0.75rem; font-size: 0.8125rem; color: var(--kin-color-on-surface-variant); line-height: 1.5; }
    .css-token-table-wrapper { border-radius: var(--radius-md, 8px); border: 1px solid var(--kin-color-outline-variant); overflow-x: auto; }
    .css-token-table { width: 100%; border-collapse: collapse; font-size: 0.8125rem; }
    .css-token-table th, .css-token-table td { padding: 0.625rem 1rem; text-align: left; border-bottom: 1px solid var(--kin-color-outline-variant); }
    .css-token-table th { font-weight: 600; color: var(--kin-color-on-surface-variant); background: color-mix(in srgb, var(--kin-color-surface-hover) 60%, transparent); white-space: nowrap; }
    .css-token-table td { color: var(--kin-color-on-surface); }
    .css-token-table tbody tr:last-child td { border-bottom: none; }
    .css-token-table tbody tr:hover { background: color-mix(in srgb, var(--kin-color-on-surface) 2%, transparent); }
    .css-token-table code { padding: 2px 6px; border-radius: 4px; background: color-mix(in srgb, var(--kin-color-primary) 8%, transparent); color: var(--kin-color-primary); font-family: 'SF Mono', 'Fira Code', monospace; font-size: 0.75rem; white-space: pre-wrap; }
  `],
})
export class DocCssTokenTableComponent {
  label = input('CSS Custom Properties');
  tokens = input.required<CssToken[]>();
}
