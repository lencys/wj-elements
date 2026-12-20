```html
<template>
  <wje-pagination
    style="width: min(100%, 700px)"
    total-items="231"
    page-size="10"
    max-pages="3"
    page-size-options="10,15,25,50"
    show-info
    show-page-size-options
  ></wje-pagination>
</template>

<script lang="ts">
  import { Pagination } from '@elements/vue';
  import { defineComponent } from 'vue';

  export default defineComponent({
    components: { Pagination },
  });
</script>
```
