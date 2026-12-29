import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const [target, example = 'basic'] = args.filter((arg) => arg !== '--css');
let name = target;
let path = example;
let css = args.includes('--css');

if (!target) {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  try {
    name = (await prompt.question('WJ component or guide section [wje-button] ')).trim() || 'wje-button';
    path = (await prompt.question('Example path [basic] ')).trim() || 'basic';
    css ||= /^y(es)?$/i.test((await prompt.question('Include custom CSS? [y/N] ')).trim());
  } finally {
    prompt.close();
  }
}

const slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
if (!slug.test(name) || !path.split('/').every((part) => slug.test(part))) {
  throw new Error('Use lowercase kebab-case for the component or guide and each part of the example path.');
}

const tag = name.startsWith('wje-') ? name : 'wje-card';
const folder = `usage/v1/${name.replace(/^wje-/, '')}/${path}`;
const output = join(fileURLToPath(new URL('../static/', import.meta.url)), folder);
const markup = `<${tag}>Example</${tag}>`;
const styles = `${tag} {\n  /* Add example styles here. */\n}`;
const style = css ? `\n<style>\n${styles}\n</style>` : '';
const imports = `import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';`;

/** Wrap source in a Markdown code fence for the playground's copy action. */
function snippet(language, source) {
  return ['```' + language, source, '```', ''].join('\n');
}

// Reserve a new directory before writing any file. Never replace an existing example.
await mkdir(dirname(output), { recursive: true });
await mkdir(output);

const index = `import Playground from '@site/src/components/global/Playground';
import javascript from './javascript.md';
import react from './react.md';
import vue from './vue.md';
${css ? "import styles from './styles.md';\n" : ''}
<Playground
  code={{ javascript, ${css ? "react: { files: { 'Example.jsx': react, 'example.css': styles } }" : 'react'}, vue }}
  src="${folder}/demo.html"
/>
`;

const demo = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${name}</title>
    <script src="/usage/v1/common.js"></script>
    <script type="module" src="/wje-elementy/wje-master.js"></script>
    <link rel="stylesheet" href="/usage/v1/common.css" />
    <link rel="stylesheet" href="/wje-elementy/light.css" />
    <link rel="stylesheet" href="/wje-elementy/dark.css" />
    <link rel="stylesheet" href="/wje-elementy/styles.css" />${style}
  </head>
  <body>
    <div class="container">${markup}</div>
  </body>
</html>
`;

const react = `${imports}${css ? "\nimport './example.css';" : ''}

export default function Example() {
  return ${markup};
}`;
const vue = `<script setup>
${imports}
</script>

<template>
  ${markup}
</template>${style}`;

await writeFile(join(output, 'demo.html'), demo);
await writeFile(join(output, 'index.md'), index);
await writeFile(join(output, 'javascript.md'), snippet('html', markup + style));
await writeFile(join(output, 'react.md'), snippet('jsx', react));
await writeFile(join(output, 'vue.md'), snippet('html', vue));
if (css) await writeFile(join(output, 'styles.md'), snippet('css', styles));

console.log(`Add this example to the Slovak and English pages.\n\nimport Example from '@site/static/${folder}/index.md';\n\n<Example />`);
