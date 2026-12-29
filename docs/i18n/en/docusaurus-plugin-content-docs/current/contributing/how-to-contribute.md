---
sidebar_label: How to contribute
---

# Contributing to WJ Elements

If you suspect a security issue, follow the [private reporting instructions](https://github.com/lencys/wj-elements/blob/main/SECURITY.md). Keep the details out of public discussions and pull requests.

## Reporting a bug or requesting a feature

Search [WJ Elements Issues](https://github.com/lencys/wj-elements/issues) for a similar report. If you cannot find one, [open an issue](https://github.com/lencys/wj-elements/issues/new).

For a bug, include the `wj-elements` version, browser and browser version, steps to reproduce, and the expected and actual results. Add a small example with sample data. For a documentation error, include the page URL and language.

For a feature request, describe the task a user needs to complete and how the component could help.

## Changing a component

Create a branch from `main` in the [WJ Elements repository](https://github.com/lencys/wj-elements). Use the Node.js version in `.nvmrc` and run these commands from the repository root.

```sh
npm ci
npm run build
npm run dev
```

Edit the component in `packages/` and add a regression test. Show changes in behavior in the local demo in `demo/components/` and the public example in `docs/static/usage/v1/`. Update the [Slovak and English documentation](https://github.com/lencys/wj-elements/blob/main/docs/CONTRIBUTING.md).

## Verification and pull request

Component tests use the files in `dist/`. After editing the source, run `npm run build`, `npm run lint` and `npm test` in a second terminal. The [documentation guide](https://github.com/lencys/wj-elements/blob/main/docs/README.md#build-and-verification) covers additional tests and the build for both languages.

In your pull request to `main`, describe the change, its impact on existing applications and the test results. Follow the [code of conduct](coc.md) in discussions.
