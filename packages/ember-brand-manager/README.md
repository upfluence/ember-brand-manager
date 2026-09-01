<div align="center">
  <img src="../../.github/assets/logo.svg" width="96" height="96" alt="">
  <h1>@upfluence/ember-brand-manager</h1>
  <p>White-labeling brand manager for Ember.</p>

[![ci](https://github.com/upfluence/ember-brand-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/upfluence/ember-brand-manager/actions/workflows/ci.yml)
[![Coverage](https://sonarqube.upfluence.co/api/project_badges/measure?project=ember-brand-manager&metric=coverage&token=sqb_24fde0af6065947fd22cfd11abdf87ed69e7f20d)](https://sonarqube.upfluence.co/dashboard?id=ember-brand-manager)
[![Maintainability Rating](https://sonarqube.upfluence.co/api/project_badges/measure?project=ember-brand-manager&metric=sqale_rating&token=sqb_24fde0af6065947fd22cfd11abdf87ed69e7f20d)](https://sonarqube.upfluence.co/dashboard?id=ember-brand-manager)
[![Quality Gate Status](https://sonarqube.upfluence.co/api/project_badges/measure?project=ember-brand-manager&metric=alert_status&token=sqb_24fde0af6065947fd22cfd11abdf87ed69e7f20d)](https://sonarqube.upfluence.co/dashboard?id=ember-brand-manager)
[![Code Smells](https://sonarqube.upfluence.co/api/project_badges/measure?project=ember-brand-manager&metric=code_smells&token=sqb_24fde0af6065947fd22cfd11abdf87ed69e7f20d)](https://sonarqube.upfluence.co/dashboard?id=ember-brand-manager)

[Compatibility](#compatibility) •
[Installation](#installation) •
[Usage](#usage) •
[Contributing](#contributing) •
[License](#license)

</div>

## Compatibility

- Ember.js v6.12 or above
- Node.js v24 or above
- pnpm 10

Apps on Ember.js below 6.12 should stay on `1.x`.

## Installation

Install the runtime addon and the host-side build integration:

```shell
ember install @upfluence/ember-brand-manager
pnpm add --save-dev @upfluence/ember-brand-bundler
```

Branding is host-managed. The runtime addon does not move public assets or inject page content on its own.

## Host setup

Configure branding in the parent application's `ember-cli-build.js`:

```js
const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { withBrandAssets } = require('@upfluence/ember-brand-bundler/ember-cli');

module.exports = function (defaults) {
  const brand = process.env.BRAND ?? 'default';
  const app = new EmberApp(defaults, {});

  return withBrandAssets(app, {
    brand,
    pageTitle: process.env.BRAND_PAGE_TITLE,
    colorScheme:
      brand === 'brand2'
        ? require('./brand-assets/brand2/color-scheme.json')
        : undefined,
    debug: process.env.EBM_DEBUG === 'true'
  }).toTree();
};
```

The host index must expose the content slots used by the bundler:

```html
<title>{{content-for "page-title"}}</title>
{{content-for "head-footer"}}
```

Omitting `withBrandAssets` is not supported. Existing applications must move branding configuration into their host build.

## Branded packages

Every application or addon that ships branded assets declares its asset directory in `package.json`:

```json
{
  "@upfluence/ember-brand-manager/metadata": {
    "assets": "./brand-assets"
  }
}
```

Assets follow this layout:

```text
brand-assets/
  default/
    public/
      assets/
        logo.svg
  brand2/
    public/
      assets/
        logo.svg
```

Every branded package must include `default/public`. The default layer is always included, then an available selected-brand layer overrides files with matching paths. Addon assets remain namespaced beneath the addon package name.

The bundler registers `{ brand }` as the package's own `@embroider/macros` configuration. Runtime code in every branded application or addon can read the selected brand through `getOwnConfig().brand`.

## Color schemes

Color schemes are optional objects passed by the host. They are not discovered in branded package directories.

```js
const colorScheme = {
  '--color-primary': '#123c69',
  '--color-accent': '#f26b38'
};
```

When defined, the bundler emits the properties in a `:root` style block. Undefined and empty objects emit no style.

## Helper

The `required-brand` helper compares a brand name with the build-time brand:

```handlebars
{{#if (required-brand "brand2")}}
  Brand-specific content
{{else}}
  Default content
{{/if}}
```

## Decorator

The `@requiredBrand` decorator redirects a route when the configured brand does not match:

```javascript
import Route from '@ember/routing/route';
import { requiredBrand } from '@upfluence/ember-brand-manager/decorators/required-brand';

@requiredBrand('brand2', 'fallback')
export default class BrandRoute extends Route {}
```

## Debugging

Set `EBM_DEBUG=true` to print discovered branded packages and asset layers during the build.

## License

This project is licensed under the [MIT License](LICENSE).
