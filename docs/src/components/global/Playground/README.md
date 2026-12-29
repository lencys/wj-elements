# Playground

Each playground loads a local `demo.html` in a preview frame and displays the code for the selected framework. The preview follows the documentation theme. Set `devicePreview` for a phone frame or use `size="400px"` to set the preview height.

## Create an example

Run `npm run playground:new` from `docs` for prompts, or supply a component name and an example path.

```sh
npm run playground:new -- wje-button theming/custom --css
```

This creates `static/usage/v1/button/theming/custom` with a working demo, an `index.md` and JavaScript, React and Vue snippets. The example path defaults to `basic`. For a guide, pass its section name in place of the component name. The generator uses `wje-card` as a starting point for guides.

Keep the demo and the snippets in sync. Import the generated example into both the Slovak and English pages.

```mdx
import Example from '@site/static/usage/v1/button/theming/custom/index.md';

<Example />
```

## Display multiple files

Use the `files` option for a framework that needs more than one file. Each entry gets its own tab and copy button. The `--css` option above generates this setup for React.

```mdx
import Playground from '@site/src/components/global/Playground';
import javascript from './javascript.md';
import react from './react.md';
import styles from './styles.md';
import vue from './vue.md';

<Playground
  code={{ javascript, react: { files: { 'Example.jsx': react, 'example.css': styles } }, vue }}
  src="usage/v1/button/theming/custom/demo.html"
/>
```
