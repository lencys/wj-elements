import WJElement from '../../dist/wje-element.js';
import CodeSnippet from '../assets/js/code-snippet-builder.js';

const dialogTemplate = `
  <wje-button dialog="toast-modal">Open dialog</wje-button>
  <wje-dialog trigger="toast-modal" headline="Toast above a dialog">
    <p>Show a toast, then close it with its X button while this dialog stays open.</p>
    <wje-button id="toast-in-dialog" color="primary">Show toast</wje-button>
  </wje-dialog>`;

const template = document.createElement('template');

template.innerHTML = `<h1>Toast</h1>
  <style>
    .wje-toast-stack[data-position$='center'] {
      --wje-toast-stack-width: 380px;
    }

    .stack-controls {
      display: grid;
      gap: 0.75rem;
      width: min(100%, 56rem);
    }

    .stack-controls-grid {
      display: grid;
      gap: 0.75rem;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      align-items: end;
    }
  </style>
  <div class="container">

    <!-- BASIC -->

    <h2>Default</h2>
    <p class="description">
      Základná ukážka komponentu <span class="tok tag">&lt;wje-toast&gt;</span>. Rôzne tlačidlá
      spúšťajú metódu <span class="tok method">notify()</span> s odlišnými parametrami:
      od jednoduchého textu až po toast s odpočtom, bez zavretia, bez avataru alebo s ikonou.
      Vložený obsah môže obsahovať <span class="tok tag">&lt;wje-avatar&gt;</span> a
      <span class="tok tag">&lt;wje-img&gt;</span> v slote <span class="tok attr">media</span>.
    </p>
    <div class="playground">
      <div class="content">
        <wje-button id="toast">Get toast</wje-button>
        <wje-button id="toast-countdown">Get toast with countdown</wje-button>
        <wje-button id="toast-without-closable">Without closable</wje-button>
        <wje-button id="toast-without-avatar">Without avatar</wje-button>
        <wje-button id="toast-with-icon">With icon</wje-button>
        <wje-button id="toast-text">Text</wje-button>
      </div>
    </div>

    <section id="toast-dialog-example">
      <h2>Toast above a dialog</h2>
      <p class="description">
        Kompozícia s <span class="tok tag">&lt;wje-dialog&gt;</span>, ktorý otvára natívny modálny dialóg.
        Tlačidlo v dialógu spustí toast cez <span class="tok method">start()</span>.
        Toast s <span class="tok attr">closable</span> zostáva nad dialógom a jeho krížik funguje aj bez
        zatvorenia dialógu. Ak najprv zatvoríš dialóg, toast zostane viditeľný do uplynutia svojho času.
      </p>
      <div class="playground">
        <div class="content">${dialogTemplate}</div>
      </div>
    </section>

    <h2>Stack playground</h2>
    <p class="description">
      Konfigurovateľná ukážka stack režimu. Cez <span class="tok tag">&lt;wje-select&gt;</span> si vieš
      vybrať zobrazenie bežného alebo vrstveného toastu, jeho pozíciu a farebný variant bez toho,
      aby demo zaplnilo viacero pevných tlačidiel.
    </p>
    <div class="playground">
      <div class="content stack-controls">
        <div class="stack-controls-grid">
          <wje-select id="toast-mode-select" label="Mode" variant="standard" max-options="1" value="stacked">
            <wje-option value="stacked" selected>Stacked</wje-option>
            <wje-option value="default">Default</wje-option>
          </wje-select>

          <wje-select
            id="toast-position-select"
            label="Position"
            variant="standard"
            max-options="1"
            value="top-center"
          >
            <wje-option value="top-start">Top left</wje-option>
            <wje-option value="top-center" selected>Top center</wje-option>
            <wje-option value="top-end">Top right</wje-option>
            <wje-option value="bottom-start">Bottom left</wje-option>
            <wje-option value="bottom-center">Bottom center</wje-option>
            <wje-option value="bottom-end">Bottom right</wje-option>
          </wje-select>

          <wje-select id="toast-color-select" label="Color" variant="standard" max-options="1" value="primary">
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
          <wje-button id="toast-stack-playground" color="primary">Show configured toast</wje-button>
        </div>
      </div>
    </div>
    
    <!-- COLOR -->

    <h2>Color</h2>
    <p class="description">
      Farebné varianty toastu ovláda atribút <span class="tok attr">color</span> na
      <span class="tok tag">&lt;wje-toast&gt;</span>. V tejto ukážke sa hodnota
      <span class="tok attr">color</span> preberá z kliknutého
      <span class="tok tag">&lt;wje-button&gt;</span> (napr. <span class="tok attr">primary</span>,
      <span class="tok attr">success</span>, <span class="tok attr">warning</span>,
      <span class="tok attr">danger</span>, <span class="tok attr">info</span>,
      <span class="tok attr">contrast</span>).
    </p>
    <div class="playground">
      <div class="content color">
        <wje-button color="primary">Primary</wje-button>
        <wje-button color="complete">Complete</wje-button>
        <wje-button color="success">Success</wje-button>
        <wje-button color="warning">Warning</wje-button>
        <wje-button color="danger">Danger</wje-button>
        <wje-button color="info">Info</wje-button>
        <wje-button color="contrast">Contrast</wje-button>
      </div>
    </div>
  </div>`;

export default class DemoToast extends WJElement {
  constructor() {
    super();

    this.count = 0;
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
   * Connects the toast demo controls and creates the modal example snippet.
   * @returns {void}
   */
  afterDraw() {
    this.context.querySelector('#toast').addEventListener('wje-button:click', (e) => {
      this.notify(`Notify body ${this.count++}`);
    });

    this.context.querySelector('#toast-countdown').addEventListener('wje-button:click', (e) => {
      this.notify(`Notify body ${this.count++}`, true);
    });

    this.context.querySelector('#toast-without-closable').addEventListener('wje-button:click', (e) => {
      this.notify(`Notify body ${this.count++}`, true, false);
    });

    this.context.querySelector('#toast-without-avatar').addEventListener('wje-button:click', (e) => {
      this.notify(`Notify body ${this.count++}`, true, false, 'primary', '');
    });

    this.context.querySelector('#toast-with-icon').addEventListener('wje-button:click', (e) => {
      this.notify(`Notify body ${this.count++}`, false, false, 'primary', '', 'bell-z');
    });

    this.context.querySelector('#toast-text').addEventListener('wje-button:click', (e) => {
      this.notify(
        `Vestibulum accumsan iaculis enim sit amet placerat. In tempor accumsan ex. Integer facilisis varius mauris hendrerit tristique. `,
        true,
        true,
        'primary',
        '',
        'bell-z'
      );
    });

    this.context.querySelector('#toast-in-dialog').addEventListener('wje-button:click', () => {
      this.notify('The toast can be closed while the dialog stays open.', false, true, 'danger', '');
    });

    const codeSnippet = new CodeSnippet();
    codeSnippet.generateSnippet(this.context.querySelector('#toast-dialog-example'), `${dialogTemplate}
      <script>
        document.getElementById('toast-in-dialog').addEventListener('wje-button:click', () => {
          const toast = Object.assign(document.createElement('wje-toast'), {
            headline: 'Notification',
            textContent: 'The toast can be closed while the dialog stays open.',
            color: 'danger',
            closable: true,
            duration: 30000,
          });
          toast.start();
        });
      </script>
    `);

    this.context.querySelector('#toast-stack-playground').addEventListener('wje-button:click', () => {
      const mode = this.context.querySelector('#toast-mode-select')?.value?.[0] || 'stacked';
      const stackPosition = this.context.querySelector('#toast-position-select')?.value?.[0] || 'top-center';
      const color = this.context.querySelector('#toast-color-select')?.value?.[0] || 'primary';

      this.notify(`Notify body ${this.count++}`, true, true, color, '', null, '30000', stackPosition, mode === 'stacked');
    });

    this.context.querySelectorAll('.color wje-button').forEach((el) => {
      el.addEventListener('wje-button:click', (e) => {
        this.notify(`Notify body ${this.count++}`, true, true, el.getAttribute('color'));
      });
    });
  }

  notify(
    message,
    countdown = false,
    closable = true,
    color = 'primary',
    src = '/assets/img/avatar.svg',
    icon = null,
    duration = '30000',
    stackPosition = null,
    stacked = false
  ) {
    let property = {
      color: color,
      headline: 'Notification',
      closable: closable,
      duration: duration,
      countdown: countdown,
      innerHTML: `${
        src &&
        `
          <wje-avatar slot="media">
            <wje-img src="${src}"></wje-img>
          </wje-avatar>
        `
      }
          ${message}
        `,
    };

    if (icon) property.icon = icon;
    if (stackPosition) property.stackPosition = stackPosition;
    if (stacked) property.stacked = true;

    const toast = Object.assign(document.createElement('wje-toast'), property);

    return toast.start();
  }
}

let __esModule = 'true';
export { __esModule };

customElements.get('demo-toast') || window.customElements.define('demo-toast', DemoToast);
