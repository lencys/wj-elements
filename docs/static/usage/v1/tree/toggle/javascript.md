```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/light.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/styles.css" />
<script>window.translations ??= new Map();</script>
<script type="module" src="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/wje-master.js"></script>

<style>
  .tree-toggle-end wje-tree-item::part(toggle) {
    order: 1;
  }
</style>

<wje-tree class="tree-toggle-end">
  <wje-tree-item>
    Documents
    <wje-tree-item>Meeting notes</wje-tree-item>
    <wje-tree-item>Project plan</wje-tree-item>
  </wje-tree-item>
</wje-tree>
```
