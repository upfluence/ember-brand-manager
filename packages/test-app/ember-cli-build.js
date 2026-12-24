'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { withBrandAssets } = require('@upfluence/ember-brand-bundler/ember-cli');

const COLOR_SCHEMES = { brand2: { '--color-primary': '#123c69' } };

module.exports = function (defaults) {
  const { BRAND: brand, WITHOUT } = process.env;
  const app = new EmberApp(defaults, {
    addons: { exclude: WITHOUT === 'bundler' ? ['@upfluence/ember-brand-bundler'] : [] }
  });

  return (WITHOUT ? app : withBrandAssets(app, { brand, colorScheme: COLOR_SCHEMES[brand] })).toTree();
};
