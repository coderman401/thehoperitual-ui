import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';
import { InfiniteScrollComponent } from '@thehoperitual/ui/infinite-scroll';
import {
  KinTabComponent,
  KinTabListComponent,
  KinTabPanelComponent,
  KinTabsComponent,
} from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

const PAGE_SIZE = 8;
const TOTAL_ITEMS = 24;

@Component({
  selector: 'doc-infinite-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    ApiTableComponent,
    CodeBlockComponent,
    ImportBlockComponent,
    IconComponent,
    InfiniteScrollComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './infinite-scroll-doc.html',
  styleUrl: './infinite-scroll-doc.scss',
})
export class InfiniteScrollDocComponent {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly activeTab = signal('overview');
  protected readonly standardDemo = this.createDemo();
  protected readonly customDemo = this.createDemo();

  protected readonly inputs: ApiProperty[] = [
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description: 'Shows the loader and blocks further requests while true.',
    },
    {
      name: 'hasMore',
      type: 'boolean',
      default: 'true',
      description: 'Set to false when the last page has loaded.',
    },
    {
      name: 'autoLoad',
      type: 'boolean',
      default: 'true',
      description:
        'Enables loading near the bottom. Set to false for button-only loading or to pause automatic retries.',
    },
    {
      name: 'scrollRoot',
      type: 'HTMLElement | null',
      default: 'null',
      description:
        'Scrollable ancestor containing the component. Defaults to the browser viewport.',
    },
    {
      name: 'loadDistance',
      type: 'number',
      default: '120',
      description: 'Preload distance in pixels. Use 0 to wait until the bottom is in view.',
    },
    {
      name: 'loader',
      type: 'TemplateRef<unknown>',
      default: 'Built-in spinner',
      description: 'Optional visual template rendered below the items while loading.',
    },
    {
      name: 'loadingLabel',
      type: 'string',
      default: 'Loading more items…',
      description: 'Loading announcement and built-in loader text.',
    },
    {
      name: 'loadMoreLabel',
      type: 'string',
      default: 'Load more',
      description: 'Accessible and visible label for the manual button.',
    },
    {
      name: 'endLabel',
      type: 'string',
      default: 'All items loaded',
      description: 'Text displayed and announced when pagination finishes.',
    },
  ];

  protected readonly outputs: ApiProperty[] = [
    {
      name: 'loadMore',
      type: 'void',
      description:
        'Emits when the scroll threshold is reached or the Load more button is activated. The handler fetches and appends the next page.',
    },
  ];

  protected readonly basicCode = `<kin-infinite-scroll
  [loading]="loading()"
  [hasMore]="hasMore()"
  (loadMore)="loadNextPage()"
>
  <ul>
    @for (item of items(); track item.id) {
      <li>{{ item.title }}</li>
    }
  </ul>
</kin-infinite-scroll>`;

  protected readonly customCode = `<ng-template #shipmentLoader>
  <span>Fetching more shipments…</span>
</ng-template>

<section #scrollPane class="scroll-pane" aria-label="Shipments" tabindex="0">
  <kin-infinite-scroll
    [scrollRoot]="scrollPane"
    [loadDistance]="0"
    [loader]="shipmentLoader"
    loadingLabel="Fetching more shipments…"
    loadMoreLabel="Load more shipments"
    endLabel="All shipments loaded"
    [loading]="loading()"
    [hasMore]="hasMore()"
    (loadMore)="loadNextPage()"
  >
    <ul>
      @for (item of items(); track item.id) {
        <li>{{ item.title }}</li>
      }
    </ul>
  </kin-infinite-scroll>
</section>`;

  protected readonly paneStyles = `.scroll-pane {
  max-block-size: 16rem;
  overflow: auto;
}

.scroll-pane:focus-visible {
  outline: 3px solid var(--kin-color-primary-ring, Highlight);
  outline-offset: 2px;
}`;

  protected readonly requestCode = `// Define fetchPage(cursor) in your data service. A null nextCursor ends the list.
readonly items = signal<Shipment[]>([]);
readonly loading = signal(false);
readonly hasMore = signal(true);
readonly error = signal('');
private cursor: string | null = null;

async loadNextPage(): Promise<void> {
  if (this.loading() || !this.hasMore()) return;

  this.loading.set(true);
  this.error.set('');

  try {
    const page = await this.shipments.fetchPage(this.cursor);
    this.items.update(items => [...items, ...page.items]);
    this.cursor = page.nextCursor;
    this.hasMore.set(this.cursor !== null);
  } catch {
    this.error.set('Could not load shipments. Select Load more to try again.');
  } finally {
    this.loading.set(false);
  }
}`;

  private createDemo() {
    const records = signal(Array.from({ length: PAGE_SIZE }, (_, index) => index + 1));
    const loading = signal(false);
    const hasMore = signal(true);
    let timer: ReturnType<typeof setTimeout> | undefined;

    this.destroyRef.onDestroy(() => clearTimeout(timer));

    return {
      records,
      loading,
      hasMore,
      loadMore: () => {
        if (loading() || !hasMore()) return;

        loading.set(true);
        timer = setTimeout(() => {
          const count = records().length;
          const nextPage = Array.from({ length: PAGE_SIZE }, (_, index) => count + index + 1);
          records.update((items) => [...items, ...nextPage]);
          hasMore.set(records().length < TOTAL_ITEMS);
          loading.set(false);
        }, 850);
      },
    };
  }
}
