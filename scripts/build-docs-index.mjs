import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { DOCS_ORIGIN, SEO_PAGES } from '../projects/docs/src/app/seo-pages.ts';

const output = resolve('dist/docs/browser');
const included = Object.entries(SEO_PAGES).filter(([, page]) => page.indexable !== false);
const canonicalUrl = (path) => new URL(path, DOCS_ORIGIN).href;

for (const [path] of included) {
  const html = await readFile(resolve(output, path, 'index.html'), 'utf8');
  if (!html.includes(`href="${canonicalUrl(path)}"`) || !html.includes('<h1')) {
    throw new Error(`Missing canonical URL or prerendered content for /${path}`);
  }
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...included.map(([path]) => `  <url><loc>${canonicalUrl(path)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

const docsIndex = [
  '# Kinetic UI',
  '',
  '> Kinetic UI is a standalone, zoneless Angular 21.2 component library published as `@kinetic-ui/core`.',
  '',
  'For an unpublished build, run `npm run pack:local` in the source checkout and install the tarball in your Angular app. After publication, install from npm with `npm install @kinetic-ui/core` or `ng add @kinetic-ui/core`. Import components from their secondary entry points, for example `@kinetic-ui/core/button`. Load `@kinetic-ui/core/tokens/tokens.css` and the default `@kinetic-ui/core/tokens/theme.css` or a theme preset.',
  '',
  '## Getting started',
  '',
  `- [Install Kinetic UI](${canonicalUrl('#install')}): Angular CLI setup and manual npm installation.`,
  ...included.filter(([path]) => !path.startsWith('components/')).map(toLink),
  '',
  '## Component documentation',
  '',
  ...included.filter(([path]) => path.startsWith('components/')).map(toLink),
  '',
  '## Agent skill',
  '',
  '- [Kinetic UI developer skill](https://github.com/coderman401/kinetic-ui/tree/main/projects/core/skills/kinetic-ui): Installation, imports, form bindings, theming, and accessibility checks. The npm package also includes this folder.',
  '',
].join('\n');

function toLink([path, page]) {
  return `- [${page.title}](${canonicalUrl(path)}): ${page.description}`;
}

await Promise.all([
  writeFile(resolve(output, 'sitemap.xml'), sitemap),
  writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl('sitemap.xml')}\n`),
  writeFile(resolve(output, 'llms.txt'), docsIndex),
  copyFile(resolve(output, '404/index.html'), resolve(output, '404.html')),
]);
