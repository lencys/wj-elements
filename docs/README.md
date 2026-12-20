# WebJET Elements Docs

The official [WebJET](https://elements.webjet.sk) documentation, built with [Docusaurus](https://docusaurus.io/).

## Preparing a release

Keep the version in the root `package.json`, root `package-lock.json` (including `packages[""]`),
and the local `packages[".."]` entry in `docs/package-lock.json` aligned. The private documentation
package keeps its own version. Add matching Slovak and English entries to
`src/components/page/reference/ReleaseNotes/release-notes.{sk,en}.json` and update both API translations.
The changelog renders those JSON files; `sync:release-notes` writes a different, legacy file and is not
part of this workflow.

The prepared **0.12.0** release contains:

- Portaled select footers and working remote search during the initial load.
- Focus delegation for controls that opt in. When a custom control extends `WJElement` and its host must focus an internal control, set `static delegatesFocus = true` in that class.
- `wje-tree-item::part(toggle)` for styling the expand and collapse control.

## Build and verification

Use Node.js 24 as specified in `.nvmrc`.
From the repository root, after installing dependencies:

```sh
npm run build
npm run test:select
npm run test:dropdown
npx web-test-runner --files 'packages/wje-{tree,tree-item}/*.test.js'
npm pack --dry-run
npm --prefix docs run build:production
```

The component tests use the built files in `dist`, so run them after building the new version. The production
documentation build generates the component manifest and design token data, copies `dist` into
`docs/static/wje-elementy`, and builds both Slovak and English documentation. Rebuild the package before
building the docs so playgrounds use the new implementation.

For a local documentation preview after building:

```sh
cd docs
npx docusaurus serve --no-open
```

Check `/api/select`, `/api/tree-item`, `/reference/changelog` and their `/en/` counterparts. Standalone playgrounds:

- `/usage/v1/select/portaled/demo.html` shows an action in the select footer that clears the selection.
- `/usage/v1/tree/toggle/demo.html` shows the expand and collapse control at the end of the row.

The repository demo (`npm run dev` from the root, then `/select` or `/tree`) also contains these examples
and uses source modules during development.

## Org chart example

The docs and the StackBlitz project share `examples/orgchart`. Edit the example there.
The `sync:wje-assets` step builds it with the local library and generates the playground at
`/usage/v1/orgchart/json/demo.html`. Its JavaScript, React and Vue tabs show the smaller
recursive example without the team filters. To check the published package separately,
run `npm ci` and `npm run dev` from `examples/orgchart`.

## Publication

Build and publication are manual steps. Confirm the release date in both release-note files, review
the package dry run and commit the release changes before publishing. Publish the built npm package
from the repository root with `npm publish`, tag the release as `v0.12.0`, and publish the corresponding
GitHub release notes. Deploy the documentation through the existing hosting workflow after the package
is available, so versioned CDN examples resolve correctly.
