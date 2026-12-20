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
