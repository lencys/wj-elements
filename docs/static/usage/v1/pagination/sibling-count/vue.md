```html
<template>
  <wje-pagination id="results" total-items="120" page-size="10" page="5" :sibling-count="count">
    <wje-icon slot="previous-icon" name="arrow-left"></wje-icon>
    <wje-icon slot="next-icon" name="arrow-right"></wje-icon>
  </wje-pagination>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const count = ref(2);
let narrow;
const update = () => {
  count.value = narrow.matches ? 1 : 2;
};
onMounted(() => {
  narrow = window.matchMedia('(max-width: 729px)');
  update();
  narrow.addEventListener('change', update);
});
onUnmounted(() => narrow.removeEventListener('change', update));
</script>
```
