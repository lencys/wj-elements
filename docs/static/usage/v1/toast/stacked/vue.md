```html
<template>
  <div class="actions">
    <div class="actions-grid">
      <wje-select ref="modeSelect" label="Mode" variant="standard" max-options="1" value="stacked">
        <wje-option value="stacked" selected>Stacked</wje-option>
        <wje-option value="default">Default</wje-option>
      </wje-select>

      <wje-select ref="positionSelect" label="Position" variant="standard" max-options="1" value="top-center">
        <wje-option value="top-start">Top left</wje-option>
        <wje-option value="top-center" selected>Top center</wje-option>
        <wje-option value="top-end">Top right</wje-option>
        <wje-option value="bottom-start">Bottom left</wje-option>
        <wje-option value="bottom-center">Bottom center</wje-option>
        <wje-option value="bottom-end">Bottom right</wje-option>
      </wje-select>

      <wje-select ref="colorSelect" label="Color" variant="standard" max-options="1" value="primary">
        <wje-option value="primary" selected>Primary</wje-option>
        <wje-option value="complete">Complete</wje-option>
        <wje-option value="success">Success</wje-option>
        <wje-option value="warning">Warning</wje-option>
        <wje-option value="danger">Danger</wje-option>
        <wje-option value="info">Info</wje-option>
        <wje-option value="contrast">Contrast</wje-option>
      </wje-select>
    </div>

    <div>
      <wje-button color="primary" @click="showToast">Show configured toast</wje-button>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        count: 0,
      };
    },
    methods: {
      notify(
        stackPosition: 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end',
        color: 'primary' | 'complete' | 'success' | 'warning' | 'danger' | 'info' | 'contrast',
        stacked: boolean
      ) {
        const toast = Object.assign(document.createElement('wje-toast'), {
          headline: 'Notification',
          color,
          countdown: true,
          closable: true,
          duration: 30000,
          innerHTML: `Notify body ${this.count++}`,
          stacked,
          stackDepth: 3,
          stackPosition,
        });

        toast.start();
      },
      showToast() {
        const stackPosition = this.$refs.positionSelect?.value?.[0] || 'top-center';
        const color = this.$refs.colorSelect?.value?.[0] || 'primary';
        const mode = this.$refs.modeSelect?.value?.[0] || 'stacked';

        this.notify(stackPosition, color, mode === 'stacked');
      },
    },
  });
</script>

<style>
  .actions {
    display: grid;
    gap: 0.75rem;
    width: min(100%, 56rem);
  }

  .actions-grid {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    align-items: end;
  }

  .wje-toast-stack[data-position$='center'] {
    --wje-toast-stack-width: 380px;
  }
</style>
```
