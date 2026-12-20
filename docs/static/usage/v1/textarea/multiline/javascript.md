```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.11.0/dist/light.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.11.0/dist/styles.css" />
<script>
  window.translations = new Map();
</script>
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/wj-elements@0.11.0/dist/wje-master.js"
  data-base-path="https://cdn.jsdelivr.net/npm/wj-elements@0.11.0/dist/"
></script>

<style>
  .multiline-demo {
    display: grid;
    gap: 1rem;
    width: min(90%, 42rem);
    margin: 1rem auto;
  }
  pre {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>

<main class="multiline-demo">
  <div id="editor"></div>
  <wje-button id="reopen">Save and reopen</wje-button>
  <p id="result" role="status">Edit the text, then save and reopen it.</p>
  <pre id="saved-json" aria-label="Saved JSON"></pre>
</main>

<script type="module">
  await customElements.whenDefined('wje-textarea');
  await customElements.whenDefined('wje-button');

  const editor = document.querySelector('#editor');
  const result = document.querySelector('#result');
  const savedJson = document.querySelector('#saved-json');

  async function openEditor(value) {
    const textarea = document.createElement('wje-textarea');
    textarea.setAttribute('label', 'Multiline text');
    textarea.setAttribute('name', 'description');
    textarea.setAttribute('rows', '6');
    textarea.value = value;
    editor.replaceChildren(textarea);
    await textarea.updateComplete;
    return textarea;
  }

  await openEditor('First line\nSecond line\n\nLast paragraph\nLiteral <br> & text\n');

  document.querySelector('#reopen').addEventListener('wje-button:click', async () => {
    const value = editor.querySelector('wje-textarea').value;
    const json = JSON.stringify({ description: value });
    const reopened = await openEditor(JSON.parse(json).description);
    savedJson.textContent = json;
    result.textContent = reopened.value === value ? 'Saved and reopened: text preserved.' : 'The text changed.';
  });
</script>
```
