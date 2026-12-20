```html
<template>
  <wje-select ref="select" portaled label="Portaled select" placeholder="Select option" variant="standard" max-height="200px" find>
    <wje-option value="option-1" selected>Option 1</wje-option>
    <wje-option value="option-2">Option 2</wje-option>
    <wje-option value="option-3">Option 3</wje-option>
    <wje-option value="option-4">Option 4</wje-option>
    <wje-option value="option-5">Option 5</wje-option>
    <wje-button slot="footer" size="small" @wje-button:click="select?.clearSelections()">Clear selection</wje-button>
  </wje-select>

  <wje-select portaled label="Portaled options" placeholder="Select option from API" variant="standard" max-height="200px" find clearable>
    <wje-options url="/api/options" item-value="value" item-text="text" option-array-path="data"></wje-options>
  </wje-select>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
  import { ref } from 'vue';

  const select = ref(null);
</script>
```
