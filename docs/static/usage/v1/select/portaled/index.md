import Playground from '@site/src/components/global/Playground';
import javascript from './javascript.md';
import react from './react.md';
import vue from './vue.md';

export const dependencies = { 'wj-elements': '0.12.0' };

<Playground
  version="7"
  size="420px"
  code={{ javascript, react: { files: { 'src/main.tsx': react }, dependencies }, vue: { files: { 'src/components/Example.vue': vue }, dependencies } }}
  src="usage/v1/select/portaled/demo.html"
/>
