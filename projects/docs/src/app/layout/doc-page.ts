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
  private detachScrollSpy?: () => void;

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
        this.detachScrollSpy?.();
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

  /**
   * Marks the last heading that has scrolled past the sticky header as current.
   * At the very bottom of the page the last heading wins, even if it cannot reach the top.
   */
  private observeHeadings(headings: HTMLElement[]): void {
    this.detachScrollSpy?.();
    const offset = 128;
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = this.document.documentElement;
      const atBottom = doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 2;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= offset) current = heading;
      }
      if (atBottom && doc.scrollTop > 0) current = headings[headings.length - 1];
      if (current) this.activeId.set(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Capture catches scrolling in any container, not just the window.
    this.document.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    this.detachScrollSpy = () => {
      cancelAnimationFrame(frame);
      this.document.removeEventListener('scroll', schedule, { capture: true });
      window.removeEventListener('resize', schedule);
    };
    update();
  }
}
