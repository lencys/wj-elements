import Playground from '@site/src/components/global/Playground';
import javascript from './javascript.md';
import react from './react.md';
import vue from './vue.md';

<Playground
  size="420px"
  code={{ javascript, react: { files: { 'src/main.tsx': react } }, vue: { files: { 'src/components/Example.vue': vue } } }}
  src="usage/v1/select/portaled/demo.html"
/>
