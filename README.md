# Ember brand tooling

This pnpm workspace contains the Ember runtime addon and the host-side build tooling used for Upfluence branding.

## Packages

- `@upfluence/ember-brand-manager`: the runtime helper and decorator.
- `@upfluence/ember-brand-bundler`: the build tooling hosts call from `ember-cli-build.js`.
- `test-app`: a private host with a branded addon and engine, used to test real Ember CLI builds.

## Development

```shell
pnpm install
pnpm lint
pnpm test
pnpm build
```

Package-specific documentation lives in each package directory.

## Releases

The packages are versioned independently. Run releases from a clean `main` branch with an upstream; `release-it` updates only the selected package, creates a package-qualified tag, and pushes the release commit and tag. GitHub Actions publishes the package represented by that tag.

```shell
pnpm run release:bundler <patch|minor|major>
pnpm run release:manager <patch|minor|major>
```

Add `--preRelease=beta` for a beta, then `--preRelease` for the next ones.

Prereleases are published under their prerelease identifier, such as `beta`; stable releases are published under `latest`. Release commands do not publish locally or create GitHub Releases.
