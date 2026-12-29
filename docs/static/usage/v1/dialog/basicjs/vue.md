```html
<template>
  <div>
    <wje-button @click="openDialog">JS Open</wje-button>
  </div>
</template>

<script lang="ts">
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
import { defineComponent } from 'vue';

export default defineComponent({
  methods: {
    openDialog() {
      const myDialog = document.createElement('wje-dialog');
      myDialog.setAttribute('headline', 'Title');
      myDialog.innerText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam non vulputate velit, at volutpat nisl.';
      
      document.body.appendChild(myDialog);
      
      myDialog.onOpen();
    }
  }
});
</script>
```
