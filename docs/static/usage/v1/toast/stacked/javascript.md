```html
<style>
  .wje-toast-stack[data-position$="center"] {
    --wje-toast-stack-width: 380px;
  }

  .toast-controls {
    display: grid;
    gap: 0.75rem;
    width: min(100%, 56rem);
  }

  .toast-controls-grid {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    align-items: end;
  }
</style>

<div class="toast-controls">
  <div class="toast-controls-grid">
    <wje-select id="toast-mode" label="Mode" variant="standard" max-options="1" value="stacked">
      <wje-option value="stacked" selected>Stacked</wje-option>
      <wje-option value="default">Default</wje-option>
    </wje-select>

    <wje-select id="toast-position" label="Position" variant="standard" max-options="1" value="top-center">
      <wje-option value="top-start">Top left</wje-option>
      <wje-option value="top-center" selected>Top center</wje-option>
      <wje-option value="top-end">Top right</wje-option>
      <wje-option value="bottom-start">Bottom left</wje-option>
      <wje-option value="bottom-center">Bottom center</wje-option>
      <wje-option value="bottom-end">Bottom right</wje-option>
    </wje-select>

    <wje-select id="toast-color" label="Color" variant="standard" max-options="1" value="primary">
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
    <wje-button id="show-toast" color="primary">Show configured toast</wje-button>
  </div>
</div>

<script type="module">
  let count = 0;

  const notify = ({ stackPosition, color, stacked }) => {
    const toast = Object.assign(document.createElement('wje-toast'), {
      headline: 'Notification',
      color,
      countdown: true,
      closable: true,
      duration: 30000,
      innerHTML: `Notify body ${count++}`,
      stacked,
      stackDepth: 3,
      stackPosition,
    });

    toast.start();
  };

  document.querySelector('#show-toast')?.addEventListener('wje-button:click', () => {
    const stackPosition = document.querySelector('#toast-position')?.value?.[0] || 'top-center';
    const color = document.querySelector('#toast-color')?.value?.[0] || 'primary';
    const mode = document.querySelector('#toast-mode')?.value?.[0] || 'stacked';

    notify({
      stackPosition,
      color,
      stacked: mode === 'stacked',
    });
  });
</script>
```
