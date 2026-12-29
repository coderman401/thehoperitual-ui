import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MenuComponent } from './menu.component';
import { MenuGroupComponent } from './menu-group.component';
import { MenuItemComponent } from './menu-item.component';
import { MenuTriggerDirective } from './menu-trigger.directive';

@Component({
  imports: [MenuComponent, MenuGroupComponent, MenuItemComponent, MenuTriggerDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button id="trigger" [kinMenuTriggerFor]="actions" [disabled]="disabled()">Options</button>
    <button id="second-trigger" [kinMenuTriggerFor]="actions">More</button>
    <kin-menu #actions="ngMenu" id="actions" aria-label="Actions" size="sm" (itemSelected)="picked.set($event)">
      <button kinMenuItem value="rename" icon="edit" shortcut="F2">Rename</button>
      <button kinMenuItem value="archive" [disabled]="true">Archive</button>
      <button kinMenuItem value="share" [submenu]="share">Share</button>
      <a kinMenuItem value="help" href="#help">Help</a>
      <kin-menu-group label="Danger zone">
        <button kinMenuItem value="delete" color="danger">Delete</button>
      </kin-menu-group>
    </kin-menu>
    <kin-menu #share="ngMenu" id="share" aria-label="Share">
      <button kinMenuItem value="copy-link">Copy link</button>
      <button kinMenuItem value="email">Send by email</button>
    </kin-menu>
  `,
})
class TestHost {
  readonly disabled = signal(false);
  readonly picked = signal<unknown>(null);
}

async function setup() {
  const fixture = TestBed.createComponent(TestHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();

  const byId = (id: string) => {
    const element = document.getElementById(id);
    if (!element) throw new Error(`No element #${id}`);
    return element;
  };
  const item = (label: string) => {
    const match = Array.from(document.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(
      (element) => element.querySelector('.kin-menu-item__label')?.textContent?.trim() === label,
    );
    if (!match) throw new Error(`No item "${label}"`);
    return match;
  };
  const press = async (key: string, init: KeyboardEventInit = {}) => {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init }),
    );
    await fixture.whenStable();
  };
  const isOpen = (id: string) => byId(id).classList.contains('kin-menu--open');
  const open = async () => {
    byId('trigger').focus();
    await press('Enter');
  };
  return { fixture, host: fixture.componentInstance, byId, item, press, isOpen, open };
}

describe('MenuComponent', () => {
  // Fill two gaps in jsdom: it has no popover API, which nested menus use to live inside their
  // parent, and it lets hidden elements take focus, which browsers refuse.
  beforeEach(() => {
    Object.assign(HTMLElement.prototype, { showPopover: vi.fn(), hidePopover: vi.fn() });
    const focus = HTMLElement.prototype.focus;
    vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (this: HTMLElement, options) {
      const menu = this.closest('.kin-menu');
      if (!menu || menu.classList.contains('kin-menu--open')) focus.call(this, options);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(HTMLElement.prototype, 'showPopover');
    Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
  });

  it('starts closed and links the trigger to the menu', async () => {
    const { byId, isOpen } = await setup();

    expect(isOpen('actions')).toBe(false);
    expect(byId('actions').getAttribute('role')).toBe('menu');
    expect(byId('trigger').getAttribute('aria-haspopup')).toBe('true');
    expect(byId('trigger').getAttribute('aria-expanded')).toBe('false');
    expect(byId('trigger').getAttribute('aria-controls')).toBe('actions');
  });

  it('opens in an overlay, focuses the first item, and goes back when closed', async () => {
    const { byId, item, press, isOpen, open } = await setup();
    const home = byId('actions').parentElement;

    await open();
    expect(isOpen('actions')).toBe(true);
    expect(byId('actions').closest('.cdk-overlay-pane')).not.toBeNull();
    expect(document.activeElement).toBe(item('Rename'));

    await press('Escape');
    expect(isOpen('actions')).toBe(false);
    expect(byId('actions').parentElement).toBe(home);
    expect(document.activeElement).toBe(byId('trigger'));
  });

  it('moves with the arrow keys, wraps, and finds items by typing', async () => {
    const { item, press, open } = await setup();
    await open();

    await press('ArrowUp');
    expect(document.activeElement).toBe(item('Delete'));
    await press('ArrowDown');
    expect(document.activeElement).toBe(item('Rename'));
    await press('h');
    expect(document.activeElement).toBe(item('Help'));
  });

  it('reports the chosen value, closes, and returns focus to the trigger', async () => {
    const { host, byId, press, isOpen, open } = await setup();
    await open();
    await press('Enter');

    expect(host.picked()).toBe('rename');
    expect(isOpen('actions')).toBe(false);
    expect(document.activeElement).toBe(byId('trigger'));
  });

  it('ignores a held Enter key, so opening a menu never picks its first item', async () => {
    const { host, press, isOpen, open } = await setup();
    await open();
    await press('Enter', { repeat: true });

    expect(host.picked()).toBeNull();
    expect(isOpen('actions')).toBe(true);
  });

  it('lets a disabled item take focus but never picks it', async () => {
    const { host, item, press, isOpen, open } = await setup();
    await open();
    await press('ArrowDown');
    expect(document.activeElement).toBe(item('Archive'));
    expect(item('Archive').getAttribute('aria-disabled')).toBe('true');

    await press('Enter');
    expect(host.picked()).toBeNull();
    expect(isOpen('actions')).toBe(true);
  });

  it('opens a nested menu inside its parent and closes it with the arrow keys', async () => {
    const { byId, item, press, isOpen, open } = await setup();
    await open();
    await press('s');
    expect(item('Share').getAttribute('aria-expanded')).toBe('false');

    await press('ArrowRight');
    expect(isOpen('share')).toBe(true);
    expect(byId('actions').contains(byId('share'))).toBe(true);
    expect(byId('share').classList.contains('kin-menu--nested')).toBe(true);
    expect(document.activeElement).toBe(item('Copy link'));

    await press('ArrowLeft');
    expect(isOpen('share')).toBe(false);
    expect(isOpen('actions')).toBe(true);
    expect(document.activeElement).toBe(item('Share'));
  });

  it('reports a nested choice on the root menu and closes every level', async () => {
    const { host, byId, press, isOpen, open } = await setup();
    await open();
    await press('s');
    await press('ArrowRight');
    await press('ArrowDown');
    await press('Enter');

    expect(host.picked()).toBe('email');
    expect(isOpen('share')).toBe(false);
    expect(isOpen('actions')).toBe(false);
    expect(document.activeElement).toBe(byId('trigger'));
  });

  it('follows a link item from the keyboard', async () => {
    const { host, item, press, open } = await setup();
    const link = item('Help');
    const followed = vi.fn((event: Event) => event.defaultPrevented);
    link.addEventListener('click', followed);
    await open();
    await press('h');
    await press('Enter');

    expect(followed).toHaveBeenCalledOnce();
    expect(followed).toHaveReturnedWith(false);
    expect(host.picked()).toBe('help');
  });

  it('closes when the pointer goes down outside, but not inside', async () => {
    const { fixture, item, isOpen, open } = await setup();
    await open();

    item('Rename').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await fixture.whenStable();
    expect(isOpen('actions')).toBe(true);

    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    document.body.click();
    await fixture.whenStable();
    expect(isOpen('actions')).toBe(false);
  });

  it('does not open from a disabled trigger', async () => {
    const { fixture, host, byId, isOpen } = await setup();
    host.disabled.set(true);
    await fixture.whenStable();

    expect(byId('trigger').hasAttribute('disabled')).toBe(true);
    byId('trigger').click();
    await fixture.whenStable();
    expect(isOpen('actions')).toBe(false);
  });

  it('opens one menu from whichever of its triggers was used', async () => {
    const { byId, item, press, isOpen } = await setup();
    for (const id of ['trigger', 'second-trigger', 'trigger']) {
      byId(id).focus();
      await press('Enter');
      expect(isOpen('actions')).toBe(true);
      expect(byId(id).getAttribute('aria-expanded')).toBe('true');
      expect(document.activeElement).toBe(item('Rename'));

      await press('Escape');
      expect(isOpen('actions')).toBe(false);
      expect(document.activeElement).toBe(byId(id));
    }
  });

  it('labels a group and marks a dangerous item', async () => {
    const { item, open } = await setup();
    await open();
    const group = item('Delete').closest('[role="group"]');
    const label = document.getElementById(group?.getAttribute('aria-labelledby') ?? '');

    expect(label?.textContent).toBe('Danger zone');
    expect(item('Delete').classList.contains('kin-menu-item--danger')).toBe(true);
    expect(item('Rename').getAttribute('type')).toBe('button');
  });
});
