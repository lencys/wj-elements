# WebJET Elements Docs

The official [WebJET](https://elements.webjet.sk) documentation, built with [Docusaurus](https://docusaurus.io/).

## Preparing a release

Keep the version in the root `package.json`, root `package-lock.json` (including `packages[""]`),
and the local `packages[".."]` entry in `docs/package-lock.json` aligned. The private documentation
package keeps its own version. Check the exact dependency and lockfile in `examples/orgchart`.
Add matching Slovak and English entries to `src/components/page/reference/ReleaseNotes/release-notes.{sk,en}.json`.
The changelog renders those JSON files. Skip the legacy `sync:release-notes` script.

Review both API translations, the installation guides and versioned CDN examples. For new features
and changed interactions, update the local demo in `demo/components/` and the public playground in
`docs/static/usage/v1/`, including the relevant framework snippets.

Version **0.14.3** fixes the UniversalService notification demo and updates the framework
examples to use the published package. Check the three sample responses with notifications
enabled and disabled, then repeat with the blob response mode.

## Build and verification

Use the Node.js version specified in `.nvmrc`. Run these checks from the repository root.

```sh
npm ci
npm --prefix docs ci
npm run build
npm run lint
npm test
npm run test:universal-service
npm run test:universal-service:integration
npm run test:file-upload:integration
npm run test:select:integration
node --test tests/unit/docs-playground.test.mjs
npm --prefix docs run typecheck
npm --prefix docs run audit:components
npm --prefix docs run build:production
git diff --check
npm pack --dry-run --json
```

The component tests use the built files in `dist`, so run them after building the new version.
The default test runner launches Chromium. Run the suite in WebKit and Firefox as well. The production
documentation build generates the component manifest and design token data, copies `dist` into
`docs/static/wje-elementy`, and builds both Slovak and English documentation. Rebuild the package before
building the docs so playgrounds use the new implementation.

The `overrides` in the documentation package select patched versions of indirect dependencies
used by the build and development server. When upgrading Docusaurus, check each override
with `npm explain` in `docs`. Remove it when upstream dependencies allow the patched version.
Check the production build and the development server after any change.

For a local documentation preview after building:

```sh
cd docs
npx docusaurus serve --no-open
```

Check `/api/select`, `/api/file-upload`, `/api/menu-item`, `/api/icon`, `/api/infinite-scroll`,
`/api/kanban`, `/reference/changelog` and their `/en/` counterparts. Open UniversalService under
Tools in both languages and check its notification demo. Verify that old `/api/` and `/en/api/`
links still reach the corresponding section with the original fragment.

Try these standalone playgrounds.

- `/usage/v1/select/status-icon/demo.html` changes the field font size and shows a calendar next to the arrow.
- `/usage/v1/tab-group/more-trigger/demo.html` uses a label and an icon for the overflow menu.
- `/usage/v1/pagination/sibling-count/demo.html` reduces the visible range on narrow screens.
- `/usage/v1/menu/megamenu/demo.html` combines links and a keyboard-operated submenu.
- `/usage/v1/radio/form/demo.html` restores the selection and text with a form reset.
- `/usage/v1/file-upload/queue/demo.html` lets you remove a pending file and select it again.
- `/usage/v1/input/theming/demo.html` shows value typography, padding, a required label and a focus outline.
- `/usage/v1/select/portaled/demo.html` includes a footer action and a **Choose template** dialog.
  Scroll to the second page, search for `sk`, replace it with `en`, then clear the field.
  Each search should show six matching templates without duplicates.
- `/usage/v1/infinite-scroll/custom/demo.html` displays markup in a row title as plain text.
- `/usage/v1/tree/toggle/demo.html` shows the expand and collapse control at the end of the row.

The repository demo (`npm run dev` from the root, then `/select` or `/tree`) also contains these examples
and uses source modules during development.

## Translations

Edit Slovak pages in `docs/docs/` and their English counterparts in
`docs/i18n/en/docusaurus-plugin-content-docs/current/` in the same change.
Keep the relative path identical in both directories. Run `npm --prefix docs run build:production`
from the repository root to verify both languages locally.

## Org chart example

The docs and the StackBlitz project share `examples/orgchart`. Edit the example there.
The `sync:wje-assets` step builds it with the local library and generates the playground at
`/usage/v1/orgchart/json/demo.html`. Its JavaScript, React and Vue tabs show the smaller
recursive example without the team filters. To check the published package separately,
run `npm ci` and `npm run dev` from `examples/orgchart`.

## Publication

For an approved release, substitute the version from the root `package.json` for `X.Y.Z`.
Confirm the release date in both languages and review the full change set. Use `npm pack --json`
to record the tarball name and integrity. Test that file in a clean consumer project. Commit the
verified release changes and tag the release `vX.Y.Z`.

Publish the exact tested tarball to npm and compare `npm view wj-elements@X.Y.Z dist.integrity`
with the recorded value. Verify a fresh install and the versioned jsDelivr scripts and styles in
a browser.

For every stable release, pin both [Forma](https://github.com/lencys/wj-elements-admin-dashboard)
and [Lipový Brod](https://github.com/lencys/wj-elements-idsk) to `X.Y.Z`. Update every CDN
import, preload, stylesheet and standalone example. Run each project's tests and open the
extracted ZIP files directly in a browser. Deploy both projects through GitHub Pages and
verify the deployed commits, loaded JS and CSS versions and key interactions on the
[dashboard](https://lencys.github.io/wj-elements-admin-dashboard/) and the
[IDSK site](https://lencys.github.io/wj-elements-idsk/).

Publish the corresponding library source, tag and GitHub Release. Keep the SK and EN guides
for both projects in sync with their versions, links, startup steps, screenshots and examples.
Deploy the documentation through the existing hosting workflow and check both live guides,
changelogs, API pages and playgrounds in both languages.
