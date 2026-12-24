# @upfluence/ember-brand-bundler

Host-side build tooling for applications that consume branded assets for both themselves and their dependencies.

## Installation

```shell
pnpm add --save-dev @upfluence/ember-brand-bundler
```

It has to be a dependency of the host itself: Ember CLI loads it as an addon, and that addon emits the files. In an addon, keep it in `devDependencies` for the dummy app.

## Ember CLI setup

Wrap the application in the host's `ember-cli-build.js`:

```js
const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { withBrandAssets } = require('@upfluence/ember-brand-bundler/ember-cli');

const COLOR_SCHEMES = { brand2: require('./brand-assets/brand2/color-scheme.json') };

module.exports = function (defaults) {
  const brand = process.env.BRAND ?? 'default';
  const app = new EmberApp(defaults, {});

  return withBrandAssets(app, { brand, colorScheme: COLOR_SCHEMES[brand] }).toTree();
};
```

The host's `index.html` exposes the slots the bundler fills:

```html
<title>{{content-for "page-title"}}</title>
{{content-for "head-footer"}}
```

Take the brand from `process.env.BRAND`: addons still read that variable for their branded translations, which the bundler doesn't handle.

## Vite setup

The same call works in an app built with `@embroider/vite`. Embroider serves the files in development and copies them to the build, and `vite.config.mjs` doesn't change:

```js
export default function (defaults) {
  return compatBuild(withBrandAssets(new EmberApp(defaults, {})), buildOnce);
}
```

`{{content-for "page-title"}}` also needs `{ availableContentForTypes: ['page-title'] }` as the third argument of `compatBuild`, since Embroider only evaluates the content types it knows about.

## Branded package metadata

Every package that ships branded assets, including the host application when applicable, declares its asset root in `package.json` using the `@upfluence/ember-brand-manager/metadata` key.

```json
{
  "@upfluence/ember-brand-manager/metadata": {
    "assets": "./brand-assets"
  }
}
```

Assets use this layout:

```text
brand-assets/
  default/
    public/
  brand2/
    public/
```

Every branded package must include `default/public`. The default layer is always included, then an available selected-brand layer overrides files whenever paths match. Application assets are emitted at the distribution root while addon assets are emitted under their own namespace. A file in the application's own `public/` directory wins over a brand file at the same path.

The bundler also registers `{ brand }` as each branded package's own `@embroider/macros` configuration. Runtime code within the host or an addon can therefore read its selected brand through `getOwnConfig().brand`.

## Options

- `brand` defaults to `BRAND` or `default`.
- `pageTitle` defaults to `BRAND_PAGE_TITLE` or `Upfluence Software`.
- `colorScheme` accepts an object of CSS custom properties. No style is emitted when omitted or empty.
- `debug` defaults to whether `EBM_DEBUG` equals `true`.

Color schemes are passed explicitly and are not loaded from branded package directories.
