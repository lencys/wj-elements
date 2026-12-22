```html
<div>
  <wje-file-upload id="attachment" label="Choose a file" max-files="1" auto-process-files="false">
    <p>Drop one attachment here</p>
    <span slot="button"><wje-icon name="paperclip" aria-hidden="true"></wje-icon> Choose a file</span>
  </wje-file-upload>
  <span id="selection" hidden>
    <span></span>
    <wje-button type="button" fill="link">Remove</wje-button>
  </span>
</div>

<script type="module">
  const upload = document.querySelector('#attachment');
  const selection = document.querySelector('#selection');
  const remove = selection.querySelector('wje-button');

  upload.addEventListener('wje-file-upload:files-added', (event) => {
    const file = event.detail[0];
    if (!file) return;
    upload.disabled = true;
    selection.querySelector('span').textContent = file.name;
    selection.hidden = false;
    remove.onclick = () => upload.removeFile(file);
  });

  upload.addEventListener('wje-file-upload:file-removed', () => {
    selection.hidden = true;
    selection.querySelector('span').textContent = '';
    remove.onclick = null;
    upload.disabled = false;
    upload.focus();
  });
</script>
```
