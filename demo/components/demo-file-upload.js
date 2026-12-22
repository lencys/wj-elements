import WJElement from '../../dist/wje-element.js';
import CodeSnippet from '../assets/js/code-snippet-builder.js';

const template = document.createElement('template');

template.innerHTML = `
  <h1>File upload</h1>
  <div class="container">
    
    <!-- IMAGES -->

    <h2>Images</h2>
    <p class="description">
      Základné použitie <span class="tok tag">&lt;wje-file-upload&gt;</span> pre obrázky: obmedzenie typov súborov cez
      <span class="tok attr">accepted-types="image/*"</span>. Obsah vnútri komponentu je custom (tu len text) a slúži ako vizuálna výzva pre drag &amp; drop.
    </p>
    <div class="playground" style="padding-inline: 1rem;">
      <div class="content">
        <wje-file-upload style="--wje-file-upload-padding: var(--wje-spacing-medium);">
          <p>Drag and drop files here</p>
        </wje-file-upload>
      </div>
    </div>

    <h2>Remove before upload</h2>
    <p class="description">
      Pri <span class="tok attr">auto-process-files="false"</span> zostane príloha v prehliadači.
      Slot <code>button</code> dopĺňa názov tlačidla ikonou spinky.
      Po výbere ukážka nastaví <code>upload.disabled = true</code>, čím zablokuje aj pretiahnutie ďalšieho súboru.
      Tlačidlo Remove zavolá <code>upload.removeFile(file)</code> a po odobratí prílohy sa výber opäť povolí.
    </p>
    <div class="playground" style="padding-inline: 1rem;">
      <div class="content">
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
      </div>
    </div>

    <!-- ICON -->

    <h2>Icon</h2>
    <p class="description">
      Vlastný obsah pred tlačidlom zobrazuje ikonu. Atribút
      <span class="tok attr">max-file-size="10000"</span> limituje veľkosť súboru a <span class="tok attr">accepted-types="mp4"</span> obmedzí povolený typ.
      Ikona je vložená ako <span class="tok tag">&lt;wje-icon&gt;</span> a jej veľkosť je upravená cez CSS premennú <span class="tok css">--wje-icon-size</span>.
    </p>
    <div class="playground" style="padding-inline: 1rem;">
      <div class="content">
        <wje-file-upload max-file-size="10000" accepted-types="mp4" icon style="--wje-file-upload-padding: var(--wje-spacing-medium);">
          <wje-icon name="cloud-upload" style="--wje-icon-size: 4rem;"></wje-icon>
          <p>Drag and drop to upload</p>
        </wje-file-upload>
      </div>
    </div>
  </div>`;

export default class DemoFileUpload extends WJElement {
   constructor() {
    super();
  }

  /**
   * Returns the template for the component.
   * @static
   * @returns {HTMLElement} The template element
   */
  static get customTemplate() {
    return template;
  }

  /**
   * Disables further selections until the user removes the queued attachment.
   */
  afterDraw() {
    const upload = this.context.querySelector('#attachment');
    const selection = this.context.querySelector('#selection');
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

    const codeSnippet = new CodeSnippet();
    codeSnippet.generateSnippet(this.context);
  }
}

let __esModule = 'true';
export { __esModule };

customElements.get('demo-file-upload') || window.customElements.define('demo-file-upload', DemoFileUpload);
