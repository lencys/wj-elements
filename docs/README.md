# WebJET Elements Docs

The official [WebJET](https://elements.webjet.sk) documentation, built with [Docusaurus](https://docusaurus.io/).

## Preparing a release

Keep the version in the root `package.json`, root `package-lock.json` (including `packages[""]`),
and the local `packages[".."]` entry in `docs/package-lock.json` aligned. The private documentation
package keeps its own version. Add matching Slovak and English entries to
`src/components/page/reference/ReleaseNotes/release-notes.{sk,en}.json` and update both API translations.
The changelog renders those JSON files; `sync:release-notes` writes a different, legacy file and is not
part of this workflow.

Version **0.13.1** includes the menu links and keyboard navigation, form reset fixes,
pending file removal and theme properties missing from the 0.13.0 npm package.
It also preserves support for `target` and `rel` on button links from 0.13.0.

## Build and verification

Use Node.js 24 as specified in `.nvmrc`.
From the repository root, after installing dependencies:

```sh
npm run build
npm run lint
npm test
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

Check `/api/menu-item`, `/api/file-upload`, `/api/radio-group`, `/api/input`, `/api/button`, `/reference/changelog` and their `/en/` counterparts. Standalone playgrounds:

- `/usage/v1/menu/megamenu/demo.html` combines links and a keyboard-operated submenu.
- `/usage/v1/radio/form/demo.html` restores the selection and text with a form reset.
- `/usage/v1/file-upload/queue/demo.html` lets you remove a pending file and select it again.
- `/usage/v1/input/theming/demo.html` shows value typography, padding, a required label and a focus outline.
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

Confirm the release date in both release-note files and check that the working tree contains the
intended source revision. Build, run the tests and review the package dry run. Commit the release
changes and use `npm pack` to prepare a tarball from the verified checkout. Publish that exact file
with `npm publish ./wj-elements-0.13.1.tgz`. Compare its integrity with `npm view wj-elements@0.13.1 dist.integrity`.

Tag the release as `v0.13.1` and publish the corresponding GitHub release notes. Deploy the
documentation through the existing hosting workflow after the package is available, so versioned
CDN examples resolve correctly. Check the [IDSK theme](https://lencys.github.io/wj-elements-idsk/#podnet)
with the pinned release before updating the live template.
