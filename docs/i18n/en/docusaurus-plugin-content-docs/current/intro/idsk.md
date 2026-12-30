---
title: Lipový Brod – a town website with an IDSK theme
description: Explore 58 IDSK 3.2.0 examples on a fictional town website. See how the appointment form uses a stepper and change the theme’s color tokens.
sidebar_label: IDSK
image: /img/idsk-lipovy-brod.png
---

On the website of **Lipový Brod**, a fictional Slovak town, you can find a service, book an appointment or report a problem. The template shows how to adapt WJ Elements to version 3.2.0 of [Slovakia’s government design system (IDSK)](https://idsk.gov.sk/).

[**Open the town website**](https://lencys.github.io/wj-elements-idsk/) · [Browse the examples](https://lencys.github.io/wj-elements-idsk/pages/katalog.html) · [Download ZIP](https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip) · [Read the article on DEV.to](https://dev.to/lencys/how-far-can-css-take-a-web-component-i-tried-it-with-slovakias-idsk-design-system-k3)

[![Lipový Brod home page with a search box and a directory of town services](/img/idsk-lipovy-brod.png)](https://lencys.github.io/wj-elements-idsk/)

This is an unofficial demo in Slovak. [Differences from IDSK](https://lencys.github.io/wj-elements-idsk/pages/rozdiely.html) explains where the appearance or behavior differs from the reference design. Use fictional details in the forms.

## Find an example by its Figma number

Go to **Ukážky IDSK → Všetky ukážky** to browse [32 components](https://lencys.github.io/wj-elements-idsk/pages/komponenty.html), [16 patterns](https://lencys.github.io/wj-elements-idsk/pages/vzory.html) and [10 page templates](https://lencys.github.io/wj-elements-idsk/pages/sablony.html). Enter a Slovak name or a number from the [Figma library](https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0) in **Vyhľadať ukážku**.

Try `1.26` and open [Krokovník (stepper)](https://lencys.github.io/wj-elements-idsk/pages/krokovnik.html). The list collapses automatically when you select another step. The header shows the current step number and a progress bar.

## How the appointment stepper works

Each step of the [appointment form](https://lencys.github.io/wj-elements-idsk/pages/rezervacia.html) has its own page. In [pages/rezervacia.html](https://github.com/lencys/wj-elements-idsk/blob/main/pages/rezervacia.html), the steps are ordinary links.

```html
<idsk-stepper current="1">
    <a href="rezervacia.html">Údaje o návšteve</a>
    <a href="sprievod.html">Sprievod na úrade</a>
    <a href="kontrola.html">Zhrnutie</a>
</idsk-stepper>
```

The `current` attribute sets the active step, starting at 1. The second page sets it to `2`. Inside its shadow DOM, the custom [`idsk-stepper`](https://github.com/lencys/wj-elements-idsk/blob/main/components/idsk-stepper/stepper.js) uses [`wje-accordion`](../api/accordion.md) to expand the list and [`wje-progress-bar`](../api/progress-bar.md) to show progress. Edit the destinations and step names directly in HTML.

## Customize the theme

Extract the ZIP and open `index.html` in your browser. The template runs without a build step or a local server. You need an internet connection to load WJ Elements 0.14.4 from jsDelivr.

1. Open [Štýly a ikony (styles and icons)](https://lencys.github.io/wj-elements-idsk/pages/styly.html) and find the [design token](../theming/design-tokens.mdx) `--wje-color-primary-6` with the value `#6ea3f9`.
2. Change its value in your local [css/light.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/light.css). This file replaces the CDN light theme and defines colors, typography, spacing and component defaults.
3. Open your local `pages/styly.html` and refresh it after each edit. The tables read values directly from CSS. Resize the window to see how responsive values change.

Edit page layout and heading styles in [css/styles.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/styles.css). Settings for specific component variants are in [css/custom.css](https://github.com/lencys/wj-elements-idsk/blob/main/css/custom.css).

Before publishing your own site, review the [credits for the template assets](https://github.com/lencys/wj-elements-idsk#credits). Replace the state emblem in both the header and footer with your own logo.

[Source code and MIT license](https://github.com/lencys/wj-elements-idsk)
