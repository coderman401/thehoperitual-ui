import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BreakpointObserver } from '@angular/cdk/layout';
import { BadgeComponent } from '@thehoperitual/ui/badge';
import { BehaviorSubject } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SidenavCollapsible, SidenavComponent, SidenavMode, SidenavPosition, SidenavVariant } from './sidenav.component';
import { SidenavGroupComponent } from './sidenav-group.component';
import { SidenavItemComponent } from './sidenav-item.component';
import { SidenavLayoutComponent } from './sidenav-layout.component';

@Component({
  imports: [BadgeComponent, SidenavComponent, SidenavGroupComponent, SidenavItemComponent, SidenavLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-sidenav-layout>
      <kin-sidenav
        #nav
        label="Main"
        [mode]="mode()"
        [position]="position()"
        [variant]="variant()"
        [collapsible]="collapsible()"
        [openOnHover]="openOnHover()"
        [(opened)]="opened"
        [(collapsed)]="collapsed"
      >
        <div kinSidenavHeader>Hope</div>
        <kin-sidenav-group label="Learn">
          <a kinSidenavItem id="lessons" icon="menu_book" href="#lessons" aria-current="page">Lessons</a>
          <a kinSidenavItem id="practice" icon="edit" href="#practice">Practice <kin-badge text="3" /></a>
        </kin-sidenav-group>
        <a kinSidenavItem id="soon" href="#soon" disabled>Coming soon</a>
        <button kinSidenavItem id="settings" [disabled]="true">Settings</button>
        <div kinSidenavFooter>
          Footer <button kinSidenavItem id="account" aria-haspopup="true" [attr.aria-expanded]="menuOpen()">Asha</button>
        </div>
      </kin-sidenav>
      <button id="opener" (click)="opened.set(true)">Menu</button>
      <button id="toggle" [attr.aria-expanded]="nav.isExpanded()" (click)="nav.toggle()">Toggle</button>
    </kin-sidenav-layout>
  `,
})
class TestHost {
  readonly mode = signal<SidenavMode>('auto');
  readonly position = signal<SidenavPosition>('start');
  readonly variant = signal<SidenavVariant>('sidebar');
  readonly collapsible = signal<SidenavCollapsible>('icons');
  readonly openOnHover = signal(false);
  readonly menuOpen = signal(false);
  readonly opened = signal(false);
  readonly collapsed = signal(false);
}

async function setup({ small = false } = {}) {
  const screen = new BehaviorSubject({ matches: small, breakpoints: {} });
  TestBed.configureTestingModule({
    providers: [{ provide: BreakpointObserver, useValue: { observe: () => screen } }],
  });
  const fixture = TestBed.createComponent(TestHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();

  const root = fixture.nativeElement as HTMLElement;
  const get = (selector: string) => {
    const element = root.querySelector<HTMLElement>(selector);
    if (!element) throw new Error(`No element ${selector}`);
    return element;
  };
  const open = async () => {
    get('#opener').focus();
    get('#opener').click();
    await fixture.whenStable();
  };
  const click = async (selector: string) => {
    get(selector).click();
    await fixture.whenStable();
  };
  const resize = async (matches: boolean) => {
    screen.next({ matches, breakpoints: {} });
    await fixture.whenStable();
  };
  const escape = async () => {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();
  };
  const isPageInert = () => get('.kin-sidenav-layout__page').hasAttribute('inert');
  return { fixture, host: fixture.componentInstance, get, open, click, resize, escape, isPageInert };
}

describe('SidenavComponent', () => {
  it('names the navigation, its groups and its items', async () => {
    const { get } = await setup();
    const group = get('[role="group"]');

    expect(get('nav').getAttribute('aria-label')).toBe('Main');
    expect(document.getElementById(group.getAttribute('aria-labelledby')!)!.textContent).toBe('Learn');
    expect(get('#practice .kin-sidenav-item__label').textContent!.trim()).toBe('Practice');
    expect(get('#practice .kin-sidenav-item__badge').textContent).toContain('3');
    expect(get('nav').textContent).not.toContain('Footer');
  });

  it('puts the mode, side, variant and state in classes for the stylesheet', async () => {
    const { fixture, host, get } = await setup();
    const classes = () => Array.from(get('kin-sidenav').classList).sort();
    expect(classes()).toEqual(['kin-sidenav', 'kin-sidenav--auto', 'kin-sidenav--sidebar', 'kin-sidenav--start']);

    host.mode.set('side');
    host.position.set('end');
    host.variant.set('floating');
    host.collapsible.set('offcanvas');
    host.collapsed.set(true);
    await fixture.whenStable();
    expect(classes()).toEqual([
      'kin-sidenav',
      'kin-sidenav--collapsed-offcanvas',
      'kin-sidenav--end',
      'kin-sidenav--floating',
      'kin-sidenav--side',
    ]);
  });

  it('never holds focus or blocks the page while it sits beside it', async () => {
    const { host, open, get, isPageInert } = await setup();
    await open();

    expect(host.opened()).toBe(false);
    expect(isPageInert()).toBe(false);
    expect(document.activeElement).toBe(get('#opener'));
  });

  it('over the page, focuses the current page, blocks the page, and undoes both on Escape', async () => {
    const { host, open, get, escape, isPageInert } = await setup({ small: true });
    expect(get('.kin-sidenav__panel').hasAttribute('role')).toBe(false);
    await open();
    expect(isPageInert()).toBe(true);
    expect(get('[role="dialog"][aria-modal="true"]').getAttribute('aria-label')).toBe('Main');
    expect(document.activeElement).toBe(get('#lessons'));

    await escape();
    expect(host.opened()).toBe(false);
    expect(isPageInert()).toBe(false);
    expect(document.activeElement).toBe(get('#opener'));
  });

  it.each(['.kin-sidenav__close', '.kin-sidenav__backdrop', '#practice'])('closes from %s', async (selector) => {
    const { host, open, get, click } = await setup({ small: true });
    await open();
    await click(selector);

    expect(host.opened()).toBe(false);
    expect(document.activeElement).toBe(get('#opener'));
  });

  it('lets go of the page when the screen gets wider, and stays closed when it narrows again', async () => {
    const { host, open, get, resize, isPageInert } = await setup({ small: true });
    await open();

    await resize(false);
    expect(host.opened()).toBe(false);
    expect(isPageInert()).toBe(false);
    expect(document.activeElement).toBe(get('#lessons'));

    await resize(true);
    expect(isPageInert()).toBe(false);
  });

  it('follows a fixed mode whatever the screen width', async () => {
    const { fixture, host, open, isPageInert } = await setup({ small: false });
    host.mode.set('over');
    await fixture.whenStable();
    await open();
    expect(isPageInert()).toBe(true);
  });

  it('adds a tooltip with the label only while collapsed beside the page', async () => {
    const { fixture, host, get, resize } = await setup();
    const tooltip = () => get('#lessons').querySelector('.kin-sidenav-item__tooltip');
    expect(tooltip()).toBeNull();

    host.collapsed.set(true);
    await fixture.whenStable();
    expect(tooltip()!.getAttribute('aria-hidden')).toBe('true');
    expect(get('#lessons .kin-sidenav-item__label').textContent!.trim()).toBe('Lessons');

    await resize(true);
    expect(tooltip()).toBeNull();
  });

  it('toggles whichever state applies, and reports it for the button', async () => {
    const { host, get, click, resize } = await setup();
    const expanded = () => get('#toggle').getAttribute('aria-expanded');
    expect(expanded()).toBe('true');

    await click('#toggle');
    expect(host.collapsed()).toBe(true);
    expect(expanded()).toBe('false');

    await resize(true);
    await click('#toggle');
    expect(host.opened()).toBe(true);
    expect(host.collapsed()).toBe(true);
    expect(expanded()).toBe('true');
  });

  it('stays open when it is not collapsible', async () => {
    const { fixture, host, get } = await setup();
    host.collapsible.set('none');
    host.collapsed.set(true);
    await fixture.whenStable();

    expect(get('kin-sidenav').className).not.toContain('collapsed');
    expect(get('#toggle').getAttribute('aria-expanded')).toBe('true');
  });

  it('stays open when an item opens a menu', async () => {
    const { host, open, click } = await setup({ small: true });
    await open();
    await click('#account');
    expect(host.opened()).toBe(true);
  });

  describe('open on hover', () => {
    afterEach(() => vi.useRealTimers());

    async function setupHover(collapsible: SidenavCollapsible = 'icons') {
      const context = await setup();
      const { fixture, host, get } = context;
      host.openOnHover.set(true);
      host.collapsible.set(collapsible);
      host.collapsed.set(true);
      await fixture.whenStable();
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });

      const wait = (time = 300) => {
        vi.advanceTimersByTime(time);
        fixture.detectChanges();
      };
      const point = (type: 'pointerenter' | 'pointerleave', pointerType = 'mouse') =>
        get('kin-sidenav').dispatchEvent(Object.assign(new Event(type), { pointerType }));
      return { ...context, point, wait };
    }

    it.each(['icons', 'offcanvas'] as const)('expands from %s and collapses again, like the toggle', async (from) => {
      const { host, get, point, wait } = await setupHover(from);
      point('pointerenter');
      wait();
      expect(host.collapsed()).toBe(false);
      expect(get('#toggle').getAttribute('aria-expanded')).toBe('true');

      point('pointerleave');
      wait();
      expect(host.collapsed()).toBe(true);
      expect(get('#toggle').getAttribute('aria-expanded')).toBe('false');
    });

    it('ignores a pointer that only passes over it, and touch', async () => {
      const { host, point, wait } = await setupHover();
      point('pointerenter');
      wait(40);
      point('pointerleave');
      wait();
      expect(host.collapsed()).toBe(true);

      point('pointerenter', 'touch');
      wait();
      expect(host.collapsed()).toBe(true);
    });

    it('waits for a menu opened from it', async () => {
      const { fixture, host, point, wait } = await setupHover();
      point('pointerenter');
      wait();
      host.menuOpen.set(true);
      fixture.detectChanges();
      point('pointerleave');
      wait();
      expect(host.collapsed()).toBe(false);

      host.menuOpen.set(false);
      fixture.detectChanges();
      wait();
      expect(host.collapsed()).toBe(true);
    });

    it('does nothing when it cannot collapse, or without `openOnHover`', async () => {
      const { fixture, host, point, wait } = await setupHover('none');
      point('pointerenter');
      wait();
      expect(host.collapsed()).toBe(true);

      host.collapsible.set('icons');
      host.openOnHover.set(false);
      fixture.detectChanges();
      point('pointerenter');
      wait();
      expect(host.collapsed()).toBe(true);
    });
  });

  it('takes disabled items out of reach', async () => {
    const { get } = await setup();

    expect(get('#settings').hasAttribute('disabled')).toBe(true);
    expect(get('#settings').getAttribute('type')).toBe('button');
    expect(get('#soon').getAttribute('aria-disabled')).toBe('true');
    expect(get('#soon').getAttribute('tabindex')).toBe('-1');
    expect(get('#lessons').hasAttribute('tabindex')).toBe(false);
  });
});
