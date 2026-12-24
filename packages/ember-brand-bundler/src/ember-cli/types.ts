import type { AssetLayer } from '../core/index.js';

export const BUNDLER_PACKAGE_NAME = '@upfluence/ember-brand-bundler';

export interface PackageManifest {
  name?: string;
  version?: string;
  keywords?: unknown;
  root?: string;
  [key: string]: unknown;
}

export interface EmberCliAddon {
  name?: string;
  root?: string;
  pkg?: PackageManifest;
  addons?: EmberCliAddon[];
  [key: string]: unknown;
}

export interface EmberCliProject {
  root: string;
  pkg: PackageManifest;
  addons: EmberCliAddon[];
  configPath(): string;
}

export interface EmberCliApplication {
  project: EmberCliProject;
  toTree(...args: never[]): unknown;
}

export interface ConfigurablePackage {
  name: string;
  root: string;
}

export interface Branding {
  layers: readonly AssetLayer[];
  content: Readonly<Record<string, string | undefined>>;
}

export interface BrandBundlerAddon extends EmberCliAddon {
  parent?: unknown;
  project?: EmberCliProject;
  branding?: Branding;
  registerBranding(branding: Branding): void;
  contentFor(type: string): string | undefined;
  treeForPublic(): unknown;
}
