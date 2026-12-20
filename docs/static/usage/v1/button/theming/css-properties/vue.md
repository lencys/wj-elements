```html
<template>
  <wje-button id="custom">Custom</wje-button>
</template>

<script lang="ts">
  import { Button } from '@elements/vue';
  import { defineComponent } from 'vue';

  export default defineComponent({
    components: { Button },
  });
</script>

<style scoped>
  wje-button#custom {
    --wje-color-base: #000000;
    --wje-button-border-color: #0af4fc;
    --wje-button-border-radius: 0;
    --wje-button-font-weight: 700;
    --wje-button-line-height: 24px;
    --wje-color-contrast: #0af4fc;
    --wje-padding-top: 1rem;
    --wje-padding-start: 0.7rem;
    --wje-padding-end: 0.7rem;
    --wje-padding-bottom: 1rem;
  }
</style>
```
