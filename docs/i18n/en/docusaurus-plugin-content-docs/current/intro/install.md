---
title: Installation with npm or a CDN
description: Install wj-elements with npm or load it from a CDN. Copy a working HTML example and configure the asset path for icons and images.
sidebar_label: Installation
---

If you already use Vite, webpack or Rollup, install the package with npm. To try it in a standalone HTML file, use the [CDN example](#cdn).

## Install with npm

With [Node.js and npm](environment.md) installed, run this command in your project directory.

```shell
npm install wj-elements
```

In version 0.13.1 the full bundle registers its translations as soon as it loads. Add the following script to the page head **before** your module script. It preserves any existing translation map. Set the page language to `en-gb` or `sk-sk` to use the bundled translations.

```html
<script>window.translations ??= new Map();</script>
```

Import the components, light theme and shared styles in your application entry file.

```js
import 'wj-elements';
import 'wj-elements/light.css';
import 'wj-elements/style.css';
```

Add a button to your HTML. Importing the library registers the `wje-button` tag in the browser.

```html
<wje-button color="primary">Confirm</wje-button>
```

To include the [dark theme](../theming/basics.md), add `import 'wj-elements/dark.css';`.

## Load from a CDN {#cdn}

Save this example as `index.html` and open it in a browser with an internet connection. You should see the same button as in the npm example.

```html
<!doctype html>
<html lang="en-gb">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>WJ Elements</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/light.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/styles.css" />
    <script>window.translations ??= new Map();</script>
    <script type="module" src="https://cdn.jsdelivr.net/npm/wj-elements@0.13.1/dist/wje-master.js"></script>
  </head>
  <body>
    <wje-button color="primary">Confirm</wje-button>
  </body>
</html>
```

When upgrading, change the version in all three URLs. The CDN file `styles.css` corresponds to the npm import `wj-elements/style.css`.

## Icons and other assets

When you load the library from a CDN, it finds its assets relative to the module URL. To override that path, add the `data-base-path` attribute to the `script` tag.

If you host the assets yourself, copy the package’s `dist/assets` directory to your web server. For example, if you serve it at `/vendor/wj-elements/dist/assets/`, set the base path to its parent directory in your application entry file.

```js
import { setBasePath } from 'wj-elements';

setBasePath('/vendor/wj-elements/dist');
```

The library uses this path for icons and for the default loading animation of `wje-img`, which in this example is served at `/vendor/wj-elements/dist/assets/img/image-loader.gif`.
