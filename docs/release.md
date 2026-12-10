# Release

## Steps

1. Describe the change.

   ```sh
   npm run changeset:add
   ```

2. Apply it.

   ```sh
   npm run changeset:bump
   ```

3. Commit the new version.

   ```sh
   git commit -am "Release x.y.z"
   ```

4. Publish.

   ```sh
   npm run build:release
   ```

See [scripts.md](./scripts.md) for what each script does.

## Prerelease

A major version can go out first as a prerelease, under the `next` dist-tag: `npm install react-interlude` still gets `latest`, `npm install react-interlude@next` gets the prerelease.

1. Enter prerelease mode, once.

   ```sh
   npx changeset pre enter next
   ```

2. Follow the steps above. The version becomes `x.0.0-next.0`, then `-next.1` at the next release, and `build:release` publishes it under `next`.

3. When it's stable, leave prerelease mode and release again: the version becomes `x.0.0`, under `latest`.

   ```sh
   npx changeset pre exit
   ```

## Requirements

- Logged in to npm (`npm login`) with an account that can publish `react-interlude`.
- The package is public: `access` is `public` in `.changeset/config.json`.
