import {
  BrandBundlerError,
  createAssetLayers,
  renderBrandContent,
  resolveBrandOptions,
  resolveBrandedPackages,
  type AssetLayer,
  type BrandAssetOptions,
  type ResolvedBrandAssetOptions
} from '../core/index.js';
import { discoverBrandedPackageCandidates, discoverRuntimePackages } from './discovery.js';
import { configurePackages } from './macros.js';
import { BUNDLER_PACKAGE_NAME, type BrandBundlerAddon, type EmberCliApplication } from './types.js';

export type { BrandAssetOptions } from '../core/index.js';

export function withBrandAssets<T extends EmberCliApplication>(app: T, options?: BrandAssetOptions): T {
  const resolvedOptions = resolveBrandOptions(options);
  const bundlerAddon = findBundlerAddon(app);
  const brandedPackages = resolveBrandedPackages(discoverBrandedPackageCandidates(app));
  const layers = createAssetLayers(brandedPackages, resolvedOptions.brand);

  configurePackages(app, [...brandedPackages, ...discoverRuntimePackages(app)], resolvedOptions.brand);
  bundlerAddon.registerBranding({
    layers,
    content: {
      'page-title': renderBrandContent('page-title', resolvedOptions),
      'head-footer': renderBrandContent('head-footer', resolvedOptions)
    }
  });
  debugBrandPlan(resolvedOptions, brandedPackages.length, layers);

  return app;
}

function findBundlerAddon(app: EmberCliApplication): BrandBundlerAddon {
  const bundlerAddon = app.project.addons.find(({ name }) => name === BUNDLER_PACKAGE_NAME);

  if (bundlerAddon === undefined) {
    throw new BrandBundlerError(`Add ${BUNDLER_PACKAGE_NAME} to the devDependencies of ${app.project.pkg.name}.`);
  }

  return bundlerAddon as BrandBundlerAddon;
}

function debugBrandPlan(
  options: ResolvedBrandAssetOptions,
  brandedPackageCount: number,
  layers: readonly AssetLayer[]
): void {
  if (!options.debug) return;

  console.info(`[ember-brand-bundler] Target brand: ${options.brand}`);
  console.info(`[ember-brand-bundler] Discovered branded packages: ${brandedPackageCount}`);

  layers.forEach((layer) => {
    console.info(
      `[ember-brand-bundler] ${layer.packageName} (${layer.brand}): ${layer.sourceDirectory} -> ${layer.destination}`
    );
  });
}
