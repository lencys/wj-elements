
/**
 * Configure default asset base path for wj-elements demos.
 * This is equivalent to calling `setBasePath(...)` before components initialize.
 */
(() => {
  const DEFAULT_WJE_BASE_PATH = '/wje-elementy/';
  const existing = document.querySelector('script[data-base-path]');

  if (!existing) {
    const basePathScript = document.createElement('script');
    basePathScript.setAttribute('data-base-path', DEFAULT_WJE_BASE_PATH);
    document.head.prepend(basePathScript);
  }

  // Explicit equivalent of `setBasePath("/dist/")` used in demo app.
  import(`${DEFAULT_WJE_BASE_PATH}base-path.js`)
    .then(({ setBasePath }) => setBasePath(DEFAULT_WJE_BASE_PATH))
    .catch(() => {
      // If base-path module fails to load, `data-base-path` fallback is still in place.
    });
})();

window.translations = new Map();

/** Keep the example in sync with the documentation theme. */
window.addEventListener('message', (event) => {
  if (event.origin !== location.origin || event.source !== parent || typeof event.data?.darkMode !== 'boolean') return;
  document.body.classList.toggle('dark', event.data.darkMode);
});
