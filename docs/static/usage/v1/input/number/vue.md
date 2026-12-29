```html
<template>
  <div class="number-example">
    <div class="number-example__inputs">
      <wje-input
        ref="clearableInput"
        variant="standard"
        label="Decimal number (clearable)"
        type="number"
        inputmode="decimal"
        min="0"
        max="1000"
        step="0.01"
        value="12.50"
        clearable
      >
        <span slot="end">&euro;</span>
      </wje-input>

      <wje-input
        ref="plainInput"
        variant="standard"
        label="Decimal number"
        type="number"
        inputmode="decimal"
        min="0"
        max="1000"
        step="0.01"
        value="99.95"
      >
        <span slot="end">&euro;</span>
      </wje-input>
    </div>

    <div class="number-example__preview">
      Clearable value: <output>{{ clearableValue }}</output><br />
      Without clearable: <output>{{ plainValue }}</output>
    </div>
  </div>
</template>

<script lang="ts">
  import 'wj-elements';
  import 'wj-elements/light.css';
  import 'wj-elements/style.css';
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        clearableValue: '12.50',
        plainValue: '99.95',
      };
    },
    mounted() {
      const bindValue = (input: any, key: 'clearableValue' | 'plainValue') => {
        const update = (event: Event) => {
          const customEvent = event as CustomEvent<{ value?: string }>;
          this[key] = customEvent.detail?.value ?? input.value ?? '';
        };

        input?.addEventListener('wje-input:input', update);
        input?.addEventListener('wje-input:clear', update);
      };

      bindValue(this.$refs.clearableInput, 'clearableValue');
      bindValue(this.$refs.plainInput, 'plainValue');
    },
  });
</script>

<style scoped>
  .number-example {
    display: block;
    width: min(440px, calc(100% - 2rem));
    margin: auto;
  }

  .number-example__inputs {
    display: grid;
    gap: 0.75rem;
  }

  .number-example__preview {
    margin-top: 0.5rem;
    color: var(--wje-color-medium);
    font-size: 14px;
  }
</style>
```
