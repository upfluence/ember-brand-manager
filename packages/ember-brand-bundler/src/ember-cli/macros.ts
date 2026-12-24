import { join, resolve } from 'node:path';

import { MacrosConfig } from '@embroider/macros/src/node';

import { BrandBundlerError } from '../core/index.js';
import type { ConfigurablePackage, EmberCliApplication } from './types.js';

export function configurePackages(
  app: EmberCliApplication,
  packages: readonly ConfigurablePackage[],
  brand: string
): void {
  const macrosConfig = MacrosConfig.for(app, resolve(app.project.configPath(), '..', '..'));

  new Map(packages.map((configurablePackage) => [configurablePackage.root, configurablePackage])).forEach(
    (configurablePackage) => configurePackage(macrosConfig, configurablePackage, brand)
  );
}

function configurePackage(macrosConfig: MacrosConfig, { name, root }: ConfigurablePackage, brand: string): void {
  try {
    macrosConfig.setOwnConfig(join(root, 'package.json'), { brand });
  } catch (error) {
    throw new BrandBundlerError(
      `Unable to configure the brand of ${name}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}
