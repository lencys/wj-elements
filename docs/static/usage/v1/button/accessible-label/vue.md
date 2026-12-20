```html
<template>
  <wje-button label="Close">
    <wje-icon slot="icon-only" name="x"></wje-icon>
  </wje-button>

  <wje-button label="Add to favorites" fill="outline">
    <wje-icon slot="icon-only" name="star"></wje-icon>
  </wje-button>
</template>

<script lang="ts">
  import { Button, Icon } from '@elements/vue';
  import { defineComponent } from 'vue';

  export default defineComponent({
    components: { Button, Icon },
  });
</script>
```
