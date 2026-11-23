import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NAV_ITEMS, NavItem } from './nav';

interface TocEntry {
  id: string;
  text: string;
}

@Component({
  selector: 'doc-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  host: {
    class: 'doc-page',
    '[attr.title]': 'null'
  },
  templateUrl: './doc-page.html',
  styleUrl: './doc-page.scss',
})
export class DocPageComponent {
  pageTitle = input.required<string>({ alias: 'title' });
  description = input('');
  /** One or two sentences on when to choose this component, and when to choose a neighbour instead. */
  usage = input('');

  private readonly route = inject(ActivatedRoute);
  private readonly position = NAV_ITEMS.findIndex(
    (item) => item.route === '/' + (this.route.snapshot.routeConfig?.path ?? ''),
  );
  protected readonly previous: NavItem | undefined = this.position > 0 ? NAV_ITEMS[this.position - 1] : undefined;
  protected readonly next: NavItem | undefined =
    this.position >= 0 ? NAV_ITEMS[this.position + 1] : undefined;

  protected readonly entries = signal<TocEntry[]>([]);
  protected readonly activeId = signal('');

  private readonly document = inject(DOCUMENT);
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');
  private headingObserver?: IntersectionObserver;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const root = this.content().nativeElement;
      // Tab panels swap content in and out, so the list is rebuilt whenever the content changes.
      const mutations = new MutationObserver(() => this.refresh(root));
      mutations.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'inert'] });
      this.refresh(root);
      destroyRef.onDestroy(() => {
        mutations.disconnect();
        this.headingObserver?.disconnect();
      });
    });
  }

  protected jumpTo(event: Event, id: string): void {
    event.preventDefault();
    const heading = this.document.getElementById(id);
    if (!heading) return;
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
    this.activeId.set(id);
  }

  private refresh(root: HTMLElement): void {
    const headings = Array.from(root.querySelectorAll<HTMLElement>('h2.doc-section-title')).filter(
      (heading) => !heading.closest('[hidden], [inert]'),
    );
    const used = new Set<string>();
    const next = headings.map((heading) => {
      const base = 'section-' + (heading.textContent ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      heading.id = id;
      heading.tabIndex = -1;
      return { id, text: (heading.textContent ?? '').trim() };
    });

    const current = this.entries();
    const unchanged = (entry: TocEntry, i: number) => entry.id === next[i]?.id && entry.text === next[i]?.text;
    if (current.length === next.length && current.every(unchanged)) {
      return;
    }
    this.entries.set(next);
    this.activeId.set(next[0]?.id ?? '');
    this.observeHeadings(headings);
  }

  /** Marks the section nearest the top of the viewport as the current one. */
  private observeHeadings(headings: HTMLElement[]): void {
    this.headingObserver?.disconnect();
    this.headingObserver = new IntersectionObserver(
      (observed) => {
        const visible = observed.find((entry) => entry.isIntersecting);
        if (visible) this.activeId.set(visible.target.id);
      },
      { rootMargin: '0px 0px -70% 0px' },
    );
    headings.forEach((heading) => this.headingObserver?.observe(heading));
  }
}
