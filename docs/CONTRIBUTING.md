# Contributing to the WJ Elements documentation

[Report security issues privately](../SECURITY.md). For a documentation error, search [WJ Elements Issues](https://github.com/lencys/wj-elements/issues) first. Include the page URL, language, affected package version and suggested correction.

## Editing the docs

- Edit the Slovak page in `docs/docs/` and its English counterpart in `docs/i18n/en/docusaurus-plugin-content-docs/current/`. These paths start at the repository root.
- To correct a generated API entry, check the component's JSDoc in `packages/` and rebuild the library. Generated files in `dist/` are overwritten on the next build.
- Keep the running example and its code snippets together in `docs/static/usage/v1/`. The interactive org chart uses the shared source in `examples/orgchart/`.

Follow the [build and preview instructions](README.md#build-and-verification). Check the changed pages in both languages and try the examples in the browser. In your pull request, link the affected pages and describe what you verified.

See the [contribution guide](i18n/en/docusaurus-plugin-content-docs/current/contributing/how-to-contribute.md) and [code of conduct](i18n/en/docusaurus-plugin-content-docs/current/contributing/coc.md). The documentation uses the [Apache 2.0 license](LICENSE).
