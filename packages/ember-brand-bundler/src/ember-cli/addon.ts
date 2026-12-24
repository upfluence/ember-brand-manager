import Funnel from 'broccoli-funnel';
import mergeTrees from 'broccoli-merge-trees';

import { BrandBundlerError } from '../core/index.js';
import { BUNDLER_PACKAGE_NAME, type BrandBundlerAddon, type Branding } from './types.js';

const addon: BrandBundlerAddon = {
  name: BUNDLER_PACKAGE_NAME,

  registerBranding(branding: Branding): void {
    this.branding = branding;
  },

  contentFor(type: string): string | undefined {
    return this.branding?.content[type];
  },

  treeForPublic(): unknown {
    if (this.parent !== this.project) return undefined;

    if (this.branding === undefined) {
      throw new BrandBundlerError(
        `${this.project?.pkg.name} installs ${BUNDLER_PACKAGE_NAME} but never calls withBrandAssets in its ember-cli-build.js.`
      );
    }

    return mergeTrees(
      this.branding.layers.map((layer) => Funnel(layer.sourceDirectory, { destDir: layer.destination })),
      { overwrite: true }
    );
  }
};

// ember-cli loads this file with require() and expects the addon itself.
export { addon as 'module.exports' };
