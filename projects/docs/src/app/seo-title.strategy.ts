import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PRIMARY_OUTLET, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { DOCS_ORIGIN, PACKAGE_NAME, SEO_PAGES, SITE_NAME } from './seo-pages';

@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.children.some((child) => child.outlet === PRIMARY_OUTLET)) {
      route = route.children.find((child) => child.outlet === PRIMARY_OUTLET)!;
    }
    const path = route.routeConfig?.path ?? '404';
    const page = SEO_PAGES[path] ?? SEO_PAGES['404']!;
    const title = `${page.title} | ${SITE_NAME}`;
    const canonical = new URL(path, DOCS_ORIGIN).href;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.indexable === false ? 'noindex, follow' : 'index, follow, max-snippet:-1' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:type', content: path.startsWith('components/') ? 'article' : 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });

    const existingLink = this.document.head.querySelector('link[rel="canonical"]');
    const existingData = this.document.getElementById('thehoperitual-ui-structured-data');
    if (page.indexable === false) {
      existingLink?.remove();
      existingData?.remove();
      this.meta.removeTag("property='og:url'");
      return;
    }

    const link = existingLink ?? this.document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', canonical);
    if (!existingLink) this.document.head.appendChild(link);
    this.meta.updateTag({ property: 'og:url', content: canonical });

    const data = existingData ?? this.document.createElement('script');
    data.id = 'thehoperitual-ui-structured-data';
    data.setAttribute('type', 'application/ld+json');
    const site = { '@type': 'WebSite', name: SITE_NAME, alternateName: PACKAGE_NAME, url: DOCS_ORIGIN };
    data.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      ...(!path ? site : {
        '@type': path.startsWith('components/') ? 'TechArticle' : 'WebPage',
        name: page.title,
        url: canonical,
        isPartOf: site,
      }),
      description: page.description,
      inLanguage: 'en',
    });
    if (!existingData) this.document.head.appendChild(data);
  }
}
