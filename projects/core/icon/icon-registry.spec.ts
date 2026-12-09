import { ChangeDetectionStrategy, Component, ErrorHandler, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { IconComponent } from './icon.component';
import { KinIconRegistry } from './icon-registry';

const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z"/></svg>';

@Component({
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<kin-icon [svgIcon]="name()" /><kin-icon>home</kin-icon>`,
})
class TestHost {
  readonly name = signal('star');
}

describe('KinIconRegistry', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('returns a fresh svg that follows the text color', async () => {
    const registry = TestBed.inject(KinIconRegistry).addSvgIconLiteral('star', STAR);
    const first = await registry.getNamedSvgIcon('star');
    const second = await registry.getNamedSvgIcon('star');

    expect(first).not.toBe(second);
    expect(first.getAttribute('fill')).toBe('currentColor');
    expect(first.getAttribute('aria-hidden')).toBe('true');
    expect(first.getAttribute('focusable')).toBe('false');
  });

  it('draws markup without an xmlns and rejects markup that is not svg', async () => {
    const registry = TestBed.inject(KinIconRegistry)
      .addSvgIconLiteral('plain', '<svg viewBox="0 0 4 4"><path d="M0 0h4v4z"/></svg>')
      .addSvgIconLiteral('text', 'not an icon');
    const svg = await registry.getNamedSvgIcon('plain');

    expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg.querySelector('path')!.namespaceURI).toBe('http://www.w3.org/2000/svg');
    await expect(registry.getNamedSvgIcon('text')).rejects.toThrow('not valid SVG');
  });

  it('removes scripts, event handlers and script links', async () => {
    const registry = TestBed.inject(KinIconRegistry).addSvgIconLiteral(
      'bad',
      '<svg onload="x()"><script>x()</script><a href=" JavaScript:x()"><path onclick="x()" d="M0 0"/></a></svg>',
    );
    const svg = await registry.getNamedSvgIcon('bad');

    expect(svg.querySelector('script')).toBeNull();
    expect(svg.hasAttribute('onload')).toBe(false);
    expect(svg.querySelector('path')!.hasAttribute('onclick')).toBe(false);
    expect(svg.querySelector('a')!.hasAttribute('href')).toBe(false);
  });

  it('keeps namespaces apart', async () => {
    const registry = TestBed.inject(KinIconRegistry)
      .addSvgIconLiteralInNamespace('brand', 'logo', STAR)
      .addSvgIconLiteral('logo', '<svg viewBox="0 0 8 8"/>');

    expect((await registry.getNamedSvgIcon('logo', 'brand')).getAttribute('viewBox')).toBe('0 0 24 24');
    expect((await registry.getNamedSvgIcon('logo')).getAttribute('viewBox')).toBe('0 0 8 8');
  });

  it('reads one icon out of a set', async () => {
    const registry = TestBed.inject(KinIconRegistry).addSvgIconSetLiteral(
      '<svg xmlns="http://www.w3.org/2000/svg"><symbol id="a" viewBox="0 0 10 10"><circle r="4"/></symbol>' +
        '<g id="b"><rect width="2" height="2"/></g></svg>',
    );
    const symbol = await registry.getNamedSvgIcon('a');
    const group = await registry.getNamedSvgIcon('b');

    expect(symbol.getAttribute('viewBox')).toBe('0 0 10 10');
    expect(symbol.querySelector('circle')).not.toBeNull();
    expect(group.querySelector('rect')).not.toBeNull();
  });

  it('fetches a url icon once and retries after a failure', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 404 })
      .mockResolvedValue({ ok: true, text: () => Promise.resolve(STAR) });
    vi.stubGlobal('fetch', fetchMock);
    const registry = TestBed.inject(KinIconRegistry).addSvgIcon('remote', '/icons/star.svg');

    await expect(registry.getNamedSvgIcon('remote')).rejects.toThrow('404');
    await registry.getNamedSvgIcon('remote');
    await registry.getNamedSvgIcon('remote');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('rejects for a name that was never registered', async () => {
    await expect(TestBed.inject(KinIconRegistry).getNamedSvgIcon('nope', 'brand')).rejects.toThrow(
      'brand:nope',
    );
  });
});

describe('IconComponent svgIcon', () => {
  it('draws the registered svg and swaps it when the name changes', async () => {
    TestBed.inject(KinIconRegistry)
      .addSvgIconLiteral('star', STAR)
      .addSvgIconLiteral('heart', '<svg viewBox="0 0 8 8"/>');
    const fixture = TestBed.createComponent(TestHost);
    const icons = (fixture.nativeElement as HTMLElement).querySelectorAll('kin-icon');
    await vi.waitFor(() => expect(icons[0]!.querySelector('svg')).not.toBeNull());

    expect(icons[0]!.getAttribute('aria-hidden')).toBe('true');
    expect(icons[0]!.textContent).toBe('');
    expect(icons[1]!.textContent).toBe('home');

    fixture.componentInstance.name.set('heart');
    await vi.waitFor(() => expect(icons[0]!.querySelector('svg')!.getAttribute('viewBox')).toBe('0 0 8 8'));
    expect(icons[0]!.querySelectorAll('svg').length).toBe(1);

    fixture.componentInstance.name.set('');
    await vi.waitFor(() => expect(icons[0]!.querySelector('svg')).toBeNull());
  });

  it('reports an unknown icon through ErrorHandler', async () => {
    const handleError = vi.fn();
    TestBed.configureTestingModule({ providers: [{ provide: ErrorHandler, useValue: { handleError } }] });
    const fixture = TestBed.createComponent(TestHost);
    fixture.componentInstance.name.set('missing');

    await vi.waitFor(() => expect(handleError).toHaveBeenCalled());
  });
});
