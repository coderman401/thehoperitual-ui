import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import {
  BreadcrumbItem,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbSeparatorDirective,
} from './breadcrumb-parts';
import { BreadcrumbComponent, BreadcrumbSize } from './breadcrumb.component';

interface CourseCrumb extends BreadcrumbItem {
  lessons: number;
}

const TRAIL: CourseCrumb[] = [
  { label: 'Home', href: '/', icon: 'home', lessons: 0 },
  { label: 'Archive', lessons: 0 },
  { label: 'Maths', href: '/maths', lessons: 12 },
  { label: 'Fractions', href: '/maths/fractions', lessons: 4 },
];

@Component({
  imports: [
    BreadcrumbComponent,
    BreadcrumbItemDirective,
    BreadcrumbLinkDirective,
    BreadcrumbSeparatorDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-breadcrumb
      id="plain"
      [items]="trail()"
      [separator]="separator()"
      [size]="size()"
      [ariaLabel]="label()"
    />

    <kin-breadcrumb id="custom" [items]="trail()" separator="/">
      <ng-template
        [kinBreadcrumbItem]="trail()"
        let-item
        let-index="index"
        let-first="first"
        let-last="last"
      >
        <a
          kinBreadcrumbLink
          [href]="item.href ?? '/none'"
          [current]="last"
          [attr.data-first]="first"
        >
          {{ index }}:{{ item.label }}:{{ item.lessons.toFixed(0) }}
        </a>
      </ng-template>
      @if (customSeparator()) {
        <ng-template kinBreadcrumbSeparator><b>then</b></ng-template>
      }
    </kin-breadcrumb>
  `,
})
class TestHost {
  readonly trail = signal(TRAIL);
  readonly separator = signal('');
  readonly size = signal<BreadcrumbSize>('md');
  readonly label = signal('Breadcrumb');
  readonly customSeparator = signal(true);
}

async function setup() {
  const fixture = TestBed.createComponent(TestHost);
  await fixture.whenStable();
  const root: HTMLElement = fixture.nativeElement;
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const one = (selector: string) => {
    const [element, ...rest] = all(selector);
    if (!element || rest.length)
      throw new Error(`Expected one ${selector}, found ${all(selector).length}`);
    return element;
  };
  const text = (selector: string) => all(selector).map((element) => element.textContent?.trim());
  return { fixture, host: fixture.componentInstance, all, one, text };
}

describe('BreadcrumbComponent', () => {
  it('renders a named landmark with an ordered list', async () => {
    const { fixture, host, all, one } = await setup();
    expect(one('#plain nav').getAttribute('aria-label')).toBe('Breadcrumb');
    expect(all('#plain nav > ol > li').length).toBe(4);

    host.label.set('Course path');
    await fixture.whenStable();
    expect(one('#plain nav').getAttribute('aria-label')).toBe('Course path');
  });

  it('links every crumb that has an href, except the current page', async () => {
    const { all, one } = await setup();
    expect(all('#plain a').map((link) => link.getAttribute('href'))).toEqual(['/', '/maths']);

    const current = one('#plain [aria-current]');
    expect(current.tagName).toBe('SPAN');
    expect(current.getAttribute('aria-current')).toBe('page');
    expect(current.textContent?.trim()).toBe('Fractions');
  });

  it('shows an icon that screen readers skip', async () => {
    const { one } = await setup();
    const icon = one('#plain a kin-icon');
    expect(icon.textContent).toBe('home');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });

  it('puts a hidden separator between crumbs, a chevron unless text is given', async () => {
    const { fixture, host, all, text } = await setup();
    expect(text('#plain .kin-breadcrumb__separator')).toEqual(Array(3).fill('chevron_right'));
    expect(all('#plain .kin-breadcrumb__separator:not([aria-hidden="true"])')).toEqual([]);

    host.separator.set('/');
    await fixture.whenStable();
    expect(text('#plain .kin-breadcrumb__separator')).toEqual(['/', '/', '/']);
  });

  it('draws the separator from a template, which wins over the text', async () => {
    const { fixture, host, text } = await setup();
    expect(text('#custom .kin-breadcrumb__separator > b')).toEqual(['then', 'then', 'then']);

    host.customSeparator.set(false);
    await fixture.whenStable();
    expect(text('#custom .kin-breadcrumb__separator')).toEqual(['/', '/', '/']);
  });

  it('draws crumbs from a template with their own fields and position', async () => {
    const { all, text } = await setup();
    expect(text('#custom a')).toEqual(['0:Home:0', '1:Archive:0', '2:Maths:12', '3:Fractions:4']);
    expect(all('#custom a').map((link) => link.dataset['first'])).toEqual([
      'true',
      'false',
      'false',
      'false',
    ]);
    expect(all('#custom a').map((link) => link.getAttribute('aria-current'))).toEqual([
      null,
      null,
      null,
      'page',
    ]);
    expect(all('#custom a.kin-breadcrumb__link').length).toBe(4);
  });

  it('follows changes to the trail', async () => {
    const { fixture, host, all, text } = await setup();
    host.trail.set(TRAIL.slice(0, 3));
    await fixture.whenStable();
    expect(text('#plain [aria-current="page"]')).toEqual(['Maths']);
    expect(all('#plain .kin-breadcrumb__separator').length).toBe(2);
  });

  it('leaves no empty landmark when there are no items', async () => {
    const { fixture, host, all } = await setup();
    host.trail.set([]);
    await fixture.whenStable();
    expect(all('nav')).toEqual([]);
  });

  it('applies the size', async () => {
    const { fixture, host, one } = await setup();
    host.size.set('lg');
    await fixture.whenStable();
    expect(one('#plain').classList).toContain('kin-breadcrumb--lg');
  });
});
