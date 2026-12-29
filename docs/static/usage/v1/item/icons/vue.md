```html
<template>
  <wje-item>
    <wje-label>Default Icon</wje-label>
    <wje-icon name="info-circle" slot="end"></wje-icon>
  </wje-item>

  <wje-item>
    <wje-label>Large Icon</wje-label>
    <wje-icon name="info-circle" size="large" slot="end"></wje-icon>
  </wje-item>

  <wje-item>
    <wje-label>Small Icon</wje-label>
    <wje-icon name="info-circle" size="small" slot="end"></wje-icon>
  </wje-item>

  <wje-item>
    <wje-icon name="star" slot="start"></wje-icon>
    <wje-label>Default Icon</wje-label>
  </wje-item>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
</script>
```
