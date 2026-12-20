import { UniversalService } from '/wje-elementy/universal-service.js';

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

const responses = {
  success: { success: true, message: 'Changes saved.', data: { id: 42 } },
  warning: { success: true, warning: true, message: 'Saved with a warning.', data: { id: 42 } },
  error: { success: false, message: 'Changes could not be saved.' },
};

document.querySelectorAll('[data-response]').forEach((button) => {
  button.addEventListener('wje-button:click', async () => {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(responses[button.dataset.response])], {
        type: 'application/json',
      })
    );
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
    } finally {
      URL.revokeObjectURL(url);
    }
  });
});
