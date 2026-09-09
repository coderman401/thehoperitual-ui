import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <doc-sidebar></doc-sidebar>
    <main class="doc-main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: `
    :host {
      display: flex;
      min-height: 100vh;
    }

    .doc-main {
      flex: 1;
      margin-left: 260px;
      min-height: 100vh;
      background: var(--kin-color-surface, #ffffff);
    }
  `,
})
export class App {}
