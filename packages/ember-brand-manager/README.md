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

```shell
pnpm add @upfluence/ember-brand-manager
```

This addon only answers "which brand is this build for?" at runtime. The files, page title and color scheme of a brand are emitted by [`@upfluence/ember-brand-bundler`](../ember-brand-bundler/README.md), which every host (app or dummy app) sets up in its `ember-cli-build.js`. The bundler also tells this addon which brand is being built; without it the brand is `default`.

A build fails when it loads a package that ships brand assets and its host doesn't install the bundler.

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

## Migrating from 2.x

Public files, page title and color scheme are no longer emitted by this addon.

- **Hosts** set up `@upfluence/ember-brand-bundler`. `brand-assets/<brand>/color-scheme.json` isn't read automatically anymore: pass it as `colorScheme`.
- **Addons and engines** declare their `brand-assets` directory in `package.json`, and set the bundler up in their dummy app.
- **Hosts go first.** A host on the bundler works with addons that are still on 2.x, as those keep emitting their own files. An addon on 3.x needs a host on the bundler.

## License

This project is licensed under the [MIT License](LICENSE).
