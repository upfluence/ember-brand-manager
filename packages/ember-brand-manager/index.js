'use strict';

const { name, version } = require('./package');

const BUNDLER_PACKAGE_NAME = '@upfluence/ember-brand-bundler';
const BRAND_METADATA_KEY = `${name}/metadata`;

module.exports = {
  name,
  version,

  options: {
    '@embroider/macros': {
      setOwnConfig: { brand: 'default' }
    }
  },

  included(parent) {
    this._super.included.apply(this, arguments);

    if (parent.project.pkg.name === name) {
      // Coverage tooling is only required when building this addon's test app.
      // eslint-disable-next-line node/no-unpublished-require
      this.options.babel.plugins.push(...require('ember-cli-code-coverage').buildBabelPlugin());
    }
  },

  treeForPublic() {
    const { addons, pkg: hostPkg } = this.project;
    const { pkg: parentPkg } = this.parent;

    if (parentPkg[BRAND_METADATA_KEY] && !addons.some((addon) => addon.name === BUNDLER_PACKAGE_NAME)) {
      throw new Error(
        `[ember-brand-manager] ${parentPkg.name} ships brand assets that only ${BUNDLER_PACKAGE_NAME} can emit. Add it to ${hostPkg.name} and call withBrandAssets in its ember-cli-build.js.`
      );
    }

    return this._super.treeForPublic.apply(this, arguments);
  }
};
