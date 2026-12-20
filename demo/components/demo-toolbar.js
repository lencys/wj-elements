import WJElement from '../../dist/wje-element.js';
import CodeSnippet from '../assets/js/code-snippet-builder.js';

const template = document.createElement('template');

template.innerHTML = `<h1>Toolbar</h1>
<div class="container">

  <style>
    .custom {
      --wje-icon-size: 10px;
    }

    .breadcrumb-variant-control {
      width: min(280px, 100%);
      margin: 0 0 1rem;
    }
  </style> 

  <!-- BASIC -->

  <h2>Default</h2>
  <p class="description">
    Základné použitie <span class="tok tag">&lt;wje-toolbar&gt;</span> s navigáciou
    <span class="tok tag">&lt;wje-breadcrumbs&gt;</span> v slote
    <span class="tok attr">start</span> a akciami
    <span class="tok tag">&lt;wje-toolbar-action&gt;</span> v slote
    <span class="tok attr">end</span>. Vhodné pre hlavičku obrazovky s cestou a
    najčastejšími tlačidlami (Create/Delete).
  </p>
  <div class="playground" style="background-color: rgba(0,0,0,.08);">
    <div class="content" style="width: 100%; margin: auto 1rem;">
      <wje-toolbar>
        <wje-breadcrumbs slot="start">
          <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
          <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
          <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
          <wje-breadcrumb href="/film">Film</wje-breadcrumb>
          <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
        </wje-breadcrumbs>
        <wje-toolbar-action slot="end">
          <wje-button>Create</wje-button>
          <wje-button>Delete</wje-button>
        </wje-toolbar-action>
      </wje-toolbar>
    </div>
  </div>

  <!-- DYNAMIC BRADCRUMBS -->

  <h2>Dynamic Breadcrumbs</h2>
  <p class="description">
    Samostatný breadcrumb trail v slote <span class="tok attr">start</span> používa
    <span class="tok attr">breakpoint-collapse="menu"</span>. Nad breakpointom sa
    skracuje cez <span class="tok attr">max-items</span>, pod ním sa zobrazí ako
    kompaktný mobilný návrat cez <span class="tok attr">collapsed-variant="back"</span>.
  </p>
  <div class="playground" style="background-color: rgba(0,0,0,.08);">
    <div class="content" style="width: 100%; margin: auto 1rem;">
      <wje-select id="breadcrumb-variant-select" class="breadcrumb-variant-control" label="Collapsed variant" variant="standard" value="back">
        <wje-option value="back" selected>back</wje-option>
        <wje-option value="text">text</wje-option>
        <wje-option value="parent-title">parent-title</wje-option>
        <wje-option value="menu-title">menu-title</wje-option>
        <wje-option value="sheet">sheet</wje-option>
        <wje-option value="dropdown">dropdown</wje-option>
      </wje-select>
      <wje-toolbar>
        <wje-breadcrumbs id="breadcrumb-variant-demo" slot="start" breakpoint="lg" breakpoint-collapse="menu" collapsed-variant="back" max-items="4" items-before-collapse="1">
          <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
          <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
          <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
          <wje-breadcrumb href="/film">Film</wje-breadcrumb>
          <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
          <wje-breadcrumb href="/color">Color</wje-breadcrumb>
        </wje-breadcrumbs>

      </wje-toolbar>
    </div>
  </div>

  <!--  DYNAMIC ACTION -->

  <h2>Dynamic Action</h2>
  <p class="description">
    <span class="tok tag">&lt;wje-toolbar-action&gt;</span> presunie tlačidlá do
    overflow menu podľa atribútu <span class="tok attr">breakpoint</span>. Ukážka
    rieši iba akcie, bez breadcrumb trailu.
  </p>
  <div class="playground" style="background-color: rgba(0,0,0,.08);">
    <div class="content" style="width: 100%; margin: auto 1rem;">
      <wje-toolbar>
        <wje-toolbar-action slot="end" breakpoint="sm">
          <wje-button>Create</wje-button>
          <wje-button>Read</wje-button>
          <wje-button>Update</wje-button>
          <wje-button>Delete</wje-button>
        </wje-toolbar-action>
      </wje-toolbar>
    </div>
  </div>

  <!-- CUSTOM DYNAMIC -->

  <h2>Custom Dynamic</h2>
  <p class="description">
    Dynamicky generované breadcrumb položky na základe routeru. Komponent
    <span class="tok tag">&lt;wje-breadcrumbs&gt;</span> používa atribúty
    <span class="tok attr">max-items</span> a
    <span class="tok attr">items-before-collapse</span> na skrátenie cesty
    a atribút <span class="tok attr">routerlinks</span> pre spoluprácu s routerom.
    JavaScript v metóde <span class="tok method">afterRouteEnter()</span> a
    <span class="tok method">afterDraw()</span> pridáva položky podľa
    <span class="tok attr">transition.breadcrumbs</span> a dopĺňa vlastný
    separator cez <span class="tok tag">&lt;wje-icon&gt;</span>.
  </p>
  <div class="playground" style="background-color: rgba(0,0,0,.08);">
    <div class="content" style="width: 100%; margin: auto 1rem;">
      <wje-toolbar>
        <wje-breadcrumbs slot="start" max-items="3" items-before-collapse="1" routerlinks id="custom-dynamic"></wje-breadcrumbs>
        <wje-toolbar-action slot="end" breakpoint="lg">
          <wje-button>Create</wje-button>
          <wje-button>Read</wje-button>
          <wje-button>Update</wje-button>
          <wje-button>Delete</wje-button>
        </wje-toolbar-action>
      </wje-toolbar>
    </div>
  </div>

  <!-- DROPDOWN -->

  <h2>Dropdown</h2>
  <p class="description">
    Ak má <span class="tok tag">&lt;wje-toolbar-action&gt;</span> už vlastný
    <span class="tok tag">&lt;wje-dropdown&gt;</span>, prebytočné tlačidlá sa
    pri zbalení pridajú do jeho menu a oddelia sa cez
    <span class="tok tag">&lt;wje-divider&gt;</span>. Breadcrumb trail používa
    <span class="tok attr">collapsed-variant="dropdown"</span>: nad breakpointom
    skracuje stred trailu a pod breakpointom presunie celý trail do hamburger menu.
  </p>
  <div class="playground" style="background-color: rgba(0,0,0,.08);">
    <div class="content" style="width: 100%; margin: auto 1rem;">
      <wje-toolbar>
        <wje-breadcrumbs slot="start" breakpoint="lg" breakpoint-collapse="menu" max-items="3" items-before-collapse="1" collapsed-variant="dropdown">
          <wje-breadcrumb href="/home" title="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
          <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
          <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
          <wje-breadcrumb href="/film">Film</wje-breadcrumb>
          <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
          <wje-breadcrumb href="/color">Color</wje-breadcrumb>
        </wje-breadcrumbs>

        <wje-toolbar-action slot="end" breakpoint="lg">
          <wje-button>Create</wje-button>
          <wje-button>Read</wje-button>
          <wje-button>Update</wje-button>
          <wje-button>Delete</wje-button>
          <wje-dropdown placement="bottom-end" offset="5">
            <wje-button slot="trigger">More</wje-button>
            <wje-menu variant="context">
              <wje-menu-item>Menu item 1</wje-menu-item>
              <wje-menu-item>Menu item 2</wje-menu-item>
              <wje-menu-item>Menu item 3</wje-menu-item>
            </wje-menu>
          </wje-dropdown>
        </wje-toolbar-action>
      </wje-toolbar>
    </div>
  </div>
</div>`;

export default class DemoToolbar extends WJElement {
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

  afterRouteEnter(transition) {
    this.objs = transition.breadcrumbs;

    this.objs?.unshift({
      name: 'home',
      text: '<wje-icon slot="start" name="home"></wje-icon>',
      params: {},
      path: '/',
    });
  }

  afterDraw(context, store2, params) {
    const codeSnippet = new CodeSnippet();
    codeSnippet.generateSnippet(this.context);

    const breadcrumbs = this.querySelector('#custom-dynamic');
    this.objs?.forEach((obj) => {
      let breadcrumb = document.createElement('wje-breadcrumb');
      breadcrumb.setAttribute('route', obj.name);
      if (obj.name === 'home') {
        breadcrumb.setAttribute('title', 'Home');
        breadcrumb.setAttribute('aria-label', 'Home');
      }
      breadcrumb.innerHTML = `${obj.text}<wje-icon slot="separator" name="minus" size="small" class="custom"></wje-icon>`;

      breadcrumbs.appendChild(breadcrumb);
    });
    breadcrumbs.refresh();

    const variantSelect = this.querySelector('#breadcrumb-variant-select');
    const variantBreadcrumbs = this.querySelector('#breadcrumb-variant-demo');
    variantSelect?.addEventListener('wje-select:change', () => {
      const value = Array.isArray(variantSelect.value) ? variantSelect.value[0] : variantSelect.value;
      if (!value) return;

      variantBreadcrumbs.setAttribute('collapsed-variant', value);
      variantBreadcrumbs.updateCollapse?.();
    });
  }
}

let __esModule = 'true';
export { __esModule };

customElements.get('demo-toolbar') || window.customElements.define('demo-toolbar', DemoToolbar);
