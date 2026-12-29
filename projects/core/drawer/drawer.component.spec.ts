import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Dialog } from '@angular/cdk/dialog';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KinDrawerConfig } from './drawer-config';
import {
  KinDrawerActionsComponent,
  KinDrawerCloseDirective,
  KinDrawerContentComponent,
  KinDrawerHeaderComponent,
} from './drawer-parts';
import { KIN_DRAWER_DATA } from './drawer-tokens';
import { KinDrawer } from './drawer.service';

@Component({
  imports: [KinDrawerHeaderComponent, KinDrawerContentComponent, KinDrawerActionsComponent, KinDrawerCloseDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-drawer-header [showCloseIcon]="true"><h2 id="filters-title">Filters</h2></kin-drawer-header>
    <kin-drawer-content>{{ data }}</kin-drawer-content>
    <kin-drawer-actions>
      <button id="cancel" kinDrawerClose>Cancel</button>
      <button id="apply" [kinDrawerClose]="'applied'">Apply</button>
    </kin-drawer-actions>
  `,
})
class FiltersDrawer {
  protected readonly data = inject(KIN_DRAWER_DATA);
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<button id="opener">Filters</button>',
})
class TestHost {}

async function setup(config?: KinDrawerConfig<string>) {
  const fixture = TestBed.createComponent(TestHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  const opener = document.getElementById('opener')!;
  opener.focus();

  const ref = TestBed.inject(KinDrawer).open<FiltersDrawer, string, string>(FiltersDrawer, config);
  const closed = vi.fn();
  ref.afterClosed().subscribe(closed);
  await fixture.whenStable();

  const pane = () => document.querySelector<HTMLElement>('.kin-drawer');
  const settle = async () => {
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
  };
  const escape = async (init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, ...init });
    // CDK reads the legacy key code.
    Object.defineProperty(event, 'keyCode', { value: 27 });
    document.body.dispatchEvent(event);
    await settle();
  };
  const clickBackdrop = async () => {
    document.querySelector<HTMLElement>('.kin-drawer-backdrop')!.click();
    await settle();
  };
  const click = async (selector: string) => {
    pane()!.querySelector<HTMLElement>(selector)!.click();
    await settle();
  };
  return { ref, closed, opener, pane, settle, escape, clickBackdrop, click };
}

describe('KinDrawer', () => {
  afterEach(() => TestBed.inject(Dialog).closeAll());

  it('opens a named dialog on the end side and passes data in', async () => {
    const { pane } = await setup({ data: 'Maths', ariaLabelledBy: 'filters-title' });
    const dialog = pane()!.querySelector('[role="dialog"]')!;

    expect(pane()!.classList).toContain('kin-drawer--end');
    expect(pane()!.classList).toContain('kin-drawer--md');
    expect(pane()!.classList).not.toContain('kin-drawer--entering');
    expect(dialog.getAttribute('aria-labelledby')).toBe('filters-title');
    expect(dialog.querySelector('.kin-drawer__content')!.textContent).toBe('Maths');
  });

  it('takes a side, a size, a label and a class', async () => {
    const { pane } = await setup({ side: 'start', size: 'lg', ariaLabel: 'Filters', panelClass: 'mine' });

    expect(pane()!.className).toContain('kin-drawer--start');
    expect(pane()!.className).toContain('kin-drawer--lg');
    expect(pane()!.classList).toContain('mine');
    expect(pane()!.querySelector('[role="dialog"]')!.getAttribute('aria-label')).toBe('Filters');
  });

  it('closes with a result and returns focus to the opener', async () => {
    const { closed, opener, pane, click } = await setup();
    await click('#apply');

    expect(closed).toHaveBeenCalledExactlyOnceWith('applied');
    expect(pane()).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it.each(['#cancel', '.kin-drawer__header button'])('closes without a result from %s', async (selector) => {
    const { closed, pane, click } = await setup();
    await click(selector);

    expect(closed).toHaveBeenCalledExactlyOnceWith(undefined);
    expect(pane()).toBeNull();
  });

  it('closes on Escape and on a backdrop click', async () => {
    const first = await setup();
    await first.escape({ shiftKey: true });
    expect(first.pane()).not.toBeNull();
    await first.escape();
    expect(first.pane()).toBeNull();

    const second = await setup();
    await second.clickBackdrop();
    expect(second.pane()).toBeNull();
  });

  it('stays open with disableClose, until its own button is used', async () => {
    const { pane, escape, clickBackdrop, click } = await setup({ disableClose: true });
    await escape();
    await clickBackdrop();
    expect(pane()).not.toBeNull();

    await click('#apply');
    expect(pane()).toBeNull();
  });

  it('can ignore Escape only', async () => {
    const { pane, escape, clickBackdrop } = await setup({ closeOnEsc: false });
    await escape();
    expect(pane()).not.toBeNull();
    await clickBackdrop();
    expect(pane()).toBeNull();
  });

  it('can open without a backdrop', async () => {
    await setup({ hasBackdrop: false });
    expect(document.querySelector('.kin-drawer-backdrop')).toBeNull();
  });

  it('waits for the closing animation before it leaves the page', async () => {
    const { ref, closed, pane, settle } = await setup();
    let finish = () => {};
    const finished = new Promise<void>((resolve) => (finish = resolve));
    pane()!.getAnimations = () => [{ finished } as unknown as Animation];

    ref.close();
    await settle();
    expect(pane()!.classList).toContain('kin-drawer--closing');
    expect(closed).toHaveBeenCalledOnce();

    finish();
    await settle();
    expect(pane()).toBeNull();
  });

  it('reports a close from outside, such as a route change', async () => {
    const { closed, pane, settle } = await setup();
    TestBed.inject(Dialog).closeAll();
    await settle();

    expect(closed).toHaveBeenCalledExactlyOnceWith(undefined);
    expect(pane()).toBeNull();
  });
});
