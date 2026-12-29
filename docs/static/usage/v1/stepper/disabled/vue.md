```html
<template>
    <wje-stepper active="primary" done="success">
        <wje-step active>
            Content 1
        </wje-step>
        <wje-step label="Step 2">
            Content 2
        </wje-step>
        <wje-step label="Step 3" disabled>
            Content 3
        </wje-step>
    </wje-stepper>
</template>

<script setup>
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
</script>
```
