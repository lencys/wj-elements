```html
<template>
  <wje-icon name="alarm" size="large"></wje-icon>
  <wje-icon name="alarm" size="large" filled></wje-icon>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
</script>

<style>
  wje-icon:not([filled])::part(svg) {
    color: yellow;
  }
  wje-icon[filled]::part(svg) {
    fill: red;
  }
</style>
```
