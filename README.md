# The Hope Ritual UI

Standalone Angular components, design tokens, preset themes, and a theme builder, published on npm as `@thehoperitual/ui`. The Angular CLI workspace contains the npm package under `projects/core` and the documentation site under `projects/docs`.

For installation, theming, and the developer skill, see the [npm package README](projects/core/README.md).

## Develop

Use Node 22.22.3 or a compatible newer version from `package.json`.

```sh
npm ci
npm run docs
npm run lint
npm test
```

## Verify a release

```sh
npm run build
npm run size
npm run test:pack
npm run docs:build
npx playwright install chromium
npm run test:browser
```

Run `npm run pack:local` to build a tarball in `dist/` for installing in an Angular app before publication. The package is built in `dist/core`. Run `npm run build:tokens-css` and `npm run build:themes` after editing the token or palette source. The full npm build runs both generators automatically before packaging. A direct `ng build core` copies the generated CSS snapshots into `dist/core/tokens/`. The docs build emits static HTML and crawler files in `dist/docs/browser`. Update the canonical origin in `projects/docs/src/app/seo-pages.ts` and the package homepage together if the public domain changes.

## Release

Every push to `main` runs [publish.yml](.github/workflows/publish.yml). If the version in `projects/core/package.json` is not on npm yet, it runs the checks above, publishes the package, and creates a `v<version>` GitHub release.

To release a new version:

1. Set the version in `projects/core/package.json` and `HOPE_RITUAL_UI_VERSION` in `projects/core/src/public-api.ts`.
2. Add a `## <version>` section to [CHANGELOG.md](projects/core/CHANGELOG.md). It becomes the release note.
3. Merge to `main`.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/), so no npm token is stored. The trusted publisher must name repository `coderman401/thehoperitual-ui`, workflow `publish.yml` and environment `npm`.

[MIT license](LICENSE)
