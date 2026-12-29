# WJ Elements

[![WJ Elements. A team directory built with the org chart, avatar and button components.](https://raw.githubusercontent.com/lencys/wj-elements/main/docs/static/img/wj-elements-preview.png)](https://elements.webjet.sk/usage/v1/orgchart/json/demo.html)

[**Admin dashboard**](https://lencys.github.io/wj-elements-admin-dashboard/) · [**Try the org chart**](https://elements.webjet.sk/usage/v1/orgchart/json/demo.html) · [**Edit in StackBlitz**](https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json) · [Documentation](https://elements.webjet.sk/en/) · [npm](https://www.npmjs.com/package/wj-elements) · [Changelog](https://elements.webjet.sk/en/reference/changelog/)

WJ Elements is a collection of 90+ native Web Components for business apps. We use them across dozens of WebJET applications. You can start with one searchable field or build a complete admin interface with the same HTML tags in plain JavaScript, React and Vue.

## Start with a complete admin dashboard

[**Forma**](https://github.com/lencys/wj-elements-admin-dashboard) is a free store dashboard built with WJ Elements and plain JavaScript. [Download the ZIP](https://github.com/lencys/wj-elements-admin-dashboard/archive/refs/heads/main.zip), extract it and open `index.html` in Chrome. The page loads WJ Elements 0.12.0 from a CDN, so all you need is an internet connection. No build step or local server required.

Open the [Cove lounge chair](https://lencys.github.io/wj-elements-admin-dashboard/#/products/cove-lounge-chair) and select **Create promotion**. Set a 20% discount to see the price drop from $269 to $215.20. Then mark the chair's existing order **ORD-10427** as paid and watch revenue rise by the original $269.

[![Forma store dashboard — revenue, sales channels and recent orders](https://raw.githubusercontent.com/lencys/wj-elements/main/docs/static/img/forma-dashboard.png)](https://lencys.github.io/wj-elements-admin-dashboard/)

[Live demo](https://lencys.github.io/wj-elements-admin-dashboard/) · [Use this template](https://github.com/lencys/wj-elements-admin-dashboard/generate) · [Customize the dashboard](https://elements.webjet.sk/en/intro/admin-dashboard/)

## Try a different theme

Open the [municipal report form](https://lencys.github.io/wj-elements-idsk/#podnet) and switch **Téma IDSK 3.2.0** off and on. Your draft stays in place. The [theme CSS](https://github.com/lencys/wj-elements-idsk/blob/main/idsk.css) uses public CSS custom properties to style the same menu, form controls and buttons. The example runs in a browser without a build step.

## Try it with your own team

Open the [org chart example](https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json) and change a name in `team.json`. Move a person from Design to Engineering by moving their entry to the other team's `reports` array. Use the filters to check the new reporting structure.

The example uses plain JavaScript and local sample data. To run it from a clone of this repository, use Node.js 24 and run the following commands.

```sh
cd examples/orgchart
npm ci
npm run dev
```

[View the source](https://github.com/lencys/wj-elements/tree/main/examples/orgchart) · [See the JavaScript, React and Vue examples](https://elements.webjet.sk/en/api/orgchart/#creating-an-org-structure-using-json-data)

## Add an org chart to your app

Install the package in an existing project with a bundler such as Vite.

```sh
npm install wj-elements
```

Import the components you need and the shared styles. The org chart uses a card for each person.

```js
import 'wj-elements/light.css';
import 'wj-elements/style.css';
import 'wj-elements/wje-card.js';
import 'wj-elements/wje-orgchart.js';
import 'wj-elements/wje-orgchart-item.js';
```

Paste this into your HTML. The nested chart goes into the manager's `child` slot. Use the minus sign on Nina's card to collapse her team.

```html
<wje-orgchart aria-label="Design team">
  <wje-orgchart-item>
    Nina Park
    <wje-orgchart slot="child">
      <wje-orgchart-item>Leo King</wje-orgchart-item>
      <wje-orgchart-item>Eva Rossi</wje-orgchart-item>
    </wje-orgchart>
  </wje-orgchart-item>
</wje-orgchart>
```

For the full bundle, including translations and icons, follow the [installation guide](https://elements.webjet.sk/en/intro/install/).

## Use a CDN

Save this example as `index.html` and open it in your browser. Keep the same version in all three URLs. Version 0.14.3 needs a translation map before the full bundle loads.

```html
<!doctype html>
<html lang="en-gb">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first WJ Elements page</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.14.3/dist/light.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.14.3/dist/styles.css">
    <script>window.translations ??= new Map();</script>
    <script type="module" src="https://cdn.jsdelivr.net/npm/wj-elements@0.14.3/dist/wje-master.js"></script>
  </head>
  <body>
    <wje-button color="primary" dialog="team">Show team</wje-button>
    <wje-dialog trigger="team" headline="Design team">
      <p>Nina Park leads the team. Leo King and Eva Rossi report to Nina.</p>
    </wje-dialog>
  </body>
</html>
```

## Explore common tasks

| Task | Components and examples |
| --- | --- |
| Search remote data inside a dialog | [Select with a portal and footer actions](https://elements.webjet.sk/en/api/select/) |
| Show a document beside an edit form | [Sliding container with an expanded panel](https://elements.webjet.sk/en/api/sliding-container/) |
| Organize nested folders | [Tree](https://elements.webjet.sk/en/api/tree/) and [tree items](https://elements.webjet.sk/en/api/tree-item/) |
| Match your app's colors and typography | [CSS variables](https://elements.webjet.sk/en/theming/css-variables/) and [themes](https://elements.webjet.sk/en/theming/themes/) |

## Development and feedback

Use the Node.js version in `.nvmrc`. From the repository root, run `npm ci`, then `npm run build` and `npm run dev`. The [documentation guide](https://github.com/lencys/wj-elements/blob/main/docs/README.md) covers both language builds and local previews.

[Report security issues privately](https://github.com/lencys/wj-elements/blob/main/SECURITY.md).

[Report a bug or suggest a feature](https://github.com/lencys/wj-elements/issues). A small reproduction, browser version and the version of `wj-elements` help us test your case. You can also [join the discussion on Discord](https://discord.com/invite/b5DqKM997s).

## License

The library uses the [MIT license](https://github.com/lencys/wj-elements/blob/main/LICENSE). The documentation has a [separate license](https://github.com/lencys/wj-elements/blob/main/docs/LICENSE).
