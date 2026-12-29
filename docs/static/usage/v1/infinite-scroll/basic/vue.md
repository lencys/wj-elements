```html
<template>
  <wje-infinite-scroll :infiniteScrollTemplate.prop="rowTemplate" url="/api/users" placement="wje-list">
    <wje-list></wje-list>
  </wje-infinite-scroll>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';

  const rowTemplate = `
    <wje-item>
      <wje-label>
        <h4>{{fullName}}</h4>
        <p>{{jobTitle}}</p>
      </wje-label>
    </wje-item>
  `;
</script>
```
