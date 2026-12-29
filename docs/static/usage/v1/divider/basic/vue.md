```html
<template>
    <wje-divider style="--wje-divider-spacing: 1rem;"></wje-divider>
    <wje-menu active style="max-width: 200px;">
      <wje-menu-item>
        Menu item
      </wje-menu-item>
      <wje-menu-item>
        Menu item
        <wje-icon slot="end" name="heart"></wje-icon>
      </wje-menu-item>
      <wje-divider style="--wje-divider-spacing: .5rem;"></wje-divider>
      <wje-menu-item>Menu item</wje-menu-item>
      <wje-menu-item>Menu item</wje-menu-item>
    </wje-menu>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
</script>
```
