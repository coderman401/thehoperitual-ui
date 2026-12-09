import { Injectable } from '@angular/core';

type IconSource = { readonly url: string } | { readonly literal: string };

const UNSAFE_ELEMENTS = ['script', 'foreignObject'];
const LINK_ATTRIBUTES = ['href', 'xlink:href'];

/**
 * Registers SVG icons by name so `<kin-icon svgIcon="name">` can draw them.
 *
 * Icons are registered once, usually in `app.config.ts`, then looked up by name. A name can sit in
 * a namespace, written `namespace:name` in the template. Only register markup and URLs you trust:
 * scripts, event handlers and `javascript:` links are stripped, but the SVG is still drawn inline.
 */
@Injectable({ providedIn: 'root' })
export class KinIconRegistry {
  private readonly icons = new Map<string, IconSource>();
  private readonly iconSets = new Map<string, IconSource[]>();
  private readonly documents = new Map<string, Promise<SVGSVGElement>>();

  /** Registers an icon that is fetched from `url` the first time it is drawn. */
  addSvgIcon(name: string, url: string): this {
    return this.addSvgIconInNamespace('', name, url);
  }

  /** Registers an icon from SVG markup. */
  addSvgIconLiteral(name: string, svg: string): this {
    return this.addSvgIconLiteralInNamespace('', name, svg);
  }

  /** Registers a URL icon in a namespace, used as `svgIcon="namespace:name"`. */
  addSvgIconInNamespace(namespace: string, name: string, url: string): this {
    this.icons.set(iconKey(namespace, name), { url });
    return this;
  }

  /** Registers an icon from SVG markup in a namespace. */
  addSvgIconLiteralInNamespace(namespace: string, name: string, svg: string): this {
    this.icons.set(iconKey(namespace, name), { literal: svg });
    return this;
  }

  /** Registers a file holding many icons. Each icon is a `<symbol>`, `<g>` or `<svg>` with an `id`. */
  addSvgIconSet(url: string): this {
    return this.addSvgIconSetInNamespace('', url);
  }

  /** Registers SVG markup holding many icons, each with an `id`. */
  addSvgIconSetLiteral(svg: string): this {
    return this.addSvgIconSetLiteralInNamespace('', svg);
  }

  /** Registers an icon set file in a namespace. */
  addSvgIconSetInNamespace(namespace: string, url: string): this {
    this.addToSet(namespace, { url });
    return this;
  }

  /** Registers icon set markup in a namespace. */
  addSvgIconSetLiteralInNamespace(namespace: string, svg: string): this {
    this.addToSet(namespace, { literal: svg });
    return this;
  }

  /** Resolves a fresh `<svg>` element for the icon, ready to insert into the page. */
  async getNamedSvgIcon(name: string, namespace = ''): Promise<SVGSVGElement> {
    const source = this.icons.get(iconKey(namespace, name));
    if (source) return this.prepare(await this.load(source));

    for (const set of this.iconSets.get(namespace) ?? []) {
      const found = findInSet(await this.load(set), name);
      if (found) return this.prepare(found);
    }

    throw new Error(`No SVG icon "${namespace ? `${namespace}:` : ''}${name}" is registered.`);
  }

  private addToSet(namespace: string, source: IconSource): void {
    this.iconSets.set(namespace, [...(this.iconSets.get(namespace) ?? []), source]);
  }

  private load(source: IconSource): Promise<SVGSVGElement> {
    const key = 'url' in source ? `url:${source.url}` : `literal:${source.literal}`;
    let parsed = this.documents.get(key);
    if (!parsed) {
      parsed = ('url' in source ? fetchSvg(source.url) : Promise.resolve(source.literal)).then(parseSvg);
      this.documents.set(key, parsed);
      // A failed fetch should be retried next time instead of cached.
      parsed.catch(() => this.documents.delete(key));
    }
    return parsed;
  }

  private prepare(source: SVGSVGElement): SVGSVGElement {
    const svg = source.cloneNode(true) as SVGSVGElement;
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('aria-hidden', 'true');
    // Icons that do not set their own fill follow the text color, so the `color` input works.
    if (!svg.hasAttribute('fill')) svg.setAttribute('fill', 'currentColor');
    return svg;
  }
}

function iconKey(namespace: string, name: string): string {
  return `${namespace}:${name}`;
}

async function fetchSvg(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not load icon "${url}" (${response.status}).`);
  }
  return response.text();
}

function parseSvg(markup: string): SVGSVGElement {
  // The HTML parser puts <svg> in the SVG namespace, so markup without xmlns still draws, and a
  // <template> keeps scripts and images inert while it is parsed.
  const template = document.createElement('template');
  template.innerHTML = markup;
  const root = template.content.querySelector('svg');
  if (!root) throw new Error('The icon is not valid SVG.');
  sanitize(root);
  return root;
}

/** Looks an icon up by `id` in a set and returns it as a standalone `<svg>`. */
function findInSet(set: SVGSVGElement, name: string): SVGSVGElement | null {
  const element = [...set.querySelectorAll('[id]')].find((candidate) => candidate.id === name);
  if (!element) return null;
  if (element.localName === 'svg') return element as SVGSVGElement;

  const svg = set.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const viewBox = element.getAttribute('viewBox') ?? set.getAttribute('viewBox');
  if (viewBox) svg.setAttribute('viewBox', viewBox);
  const children = element.localName === 'symbol' ? [...element.childNodes] : [element];
  for (const child of children) svg.appendChild(child.cloneNode(true));
  return svg;
}

function sanitize(root: Element): void {
  for (const tag of UNSAFE_ELEMENTS) {
    root.querySelectorAll(tag).forEach((element) => element.remove());
  }
  // `<animate attributeName="href">` could swap in a script URL after the check below.
  root.querySelectorAll('animate, set').forEach((element) => {
    if (/href$/.test(element.getAttribute('attributeName') ?? '')) element.remove();
  });
  for (const element of [root, ...root.querySelectorAll('*')]) {
    for (const attribute of [...element.attributes]) {
      const value = attribute.value.replace(/\s/g, '').toLowerCase();
      const isHandler = attribute.name.toLowerCase().startsWith('on');
      const isScriptLink = LINK_ATTRIBUTES.includes(attribute.name) && value.startsWith('javascript:');
      if (isHandler || isScriptLink) element.removeAttribute(attribute.name);
    }
  }
}
