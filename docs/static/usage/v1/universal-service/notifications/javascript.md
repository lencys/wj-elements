```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.14.4/dist/light.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.14.4/dist/styles.css" />
<script>
  window.translations = new Map();
</script>
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/wj-elements@0.14.4/dist/wje-master.js"
  data-base-path="https://cdn.jsdelivr.net/npm/wj-elements@0.14.4/dist/"
></script>

<style>
  .notifications-demo {
    display: grid;
    gap: 1rem;
    width: min(90%, 42rem);
    margin: 1rem auto;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  pre {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>

<main class="notifications-demo">
  <wje-checkbox id="notify" checked>Enable notifications</wje-checkbox>
  <wje-checkbox id="blob">Use blob response mode for JSON</wje-checkbox>
  <div class="actions">
    <wje-button data-response="success" color="success">Success</wje-button>
    <wje-button data-response="warning" color="warning">Warning</wje-button>
    <wje-button data-response="error" color="danger">Error</wje-button>
  </div>
  <p>Each button loads a local JSON file. No data is saved.</p>
  <pre id="result" role="status">Choose a response.</pre>
</main>

<script type="module">
  import { UniversalService } from 'https://cdn.jsdelivr.net/npm/wj-elements@0.14.4/dist/universal-service.js';

  await Promise.all(['wje-button', 'wje-checkbox', 'wje-toast'].map((tag) => customElements.whenDefined(tag)));

  const service = new UniversalService();
  const output = document.querySelector('#result');
  let notificationCount = 0;

  // Demo host integration. Applications can use their existing window.notify.
  window.notify = (message, countdown, type) => {
    notificationCount++;
    const toast = document.createElement('wje-toast');
    toast.headline = type === 'WARNING' ? 'Warning' : type === true ? 'Success' : 'Error';
    toast.textContent = message;
    toast.color = type === 'WARNING' ? 'warning' : type === true ? 'success' : 'danger';
    toast.countdown = countdown;
    toast.closable = true;
    toast.duration = 5000;
    toast.stacked = true;
    toast.stackPosition = 'bottom-end';
    document.body.append(toast);
    toast.start();
  };

  document.querySelectorAll('[data-response]').forEach((button) => {
    button.addEventListener('wje-button:click', async () => {
      const url = `./${button.dataset.response}.json`;
      const before = notificationCount;
      const options = {
        responseType: document.querySelector('#blob').checked ? 'blob' : 'data',
        notify: document.querySelector('#notify').checked,
      };
      try {
        const data = await service.get(url, null, false, null, options);
        output.textContent = JSON.stringify(
          { response: button.dataset.response, options, data, notifications: notificationCount - before },
          null,
          2
        );
      } catch (error) {
        // Display the error state without creating a second toast.
        output.textContent = JSON.stringify(
          {
            response: button.dataset.response,
            options,
            error: error.message,
            status: error.status,
            notified: error.notified === true,
            notifications: notificationCount - before,
          },
          null,
          2
        );
      }
    });
  });
</script>
```
