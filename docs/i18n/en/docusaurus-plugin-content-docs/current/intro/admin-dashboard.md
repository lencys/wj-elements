---
title: Forma – store admin dashboard template
description: Download a free WJ Elements dashboard and open index.html in your browser. Try a product discount and see how a payment changes revenue.
sidebar_label: Admin Dashboard
image: /img/forma-dashboard.png
---

Forma is a free dashboard template for a fictional homeware store. The dashboard, tables and forms are written in HTML. CSS controls the layout and themes. JavaScript fills in the data, draws the charts and handles interactions. Open the template without installing packages, running a build or starting a server.

[**Open the live demo**](https://lencys.github.io/wj-elements-admin-dashboard/) · [Use this template](https://github.com/lencys/wj-elements-admin-dashboard/generate)

[![Forma dashboard with a revenue chart, sales channels and recent orders](/img/forma-dashboard.png)](https://lencys.github.io/wj-elements-admin-dashboard/)

## Run it from disk

1. [Download the ZIP](https://github.com/lencys/wj-elements-admin-dashboard/archive/refs/heads/main.zip) and extract the entire archive.
2. Open `index.html` in Chrome from the extracted folder. You need an internet connection to load WJ Elements 0.14.4 from the CDN.
3. In `index.html`, change the store name **Forma** next to the logo. Save the file and refresh the page.

To publish the dashboard, copy the folder contents to any static host. Keep the directory structure intact.

To start with one component, open the [discount slider](https://lencys.github.io/wj-elements-admin-dashboard/examples/discount.html). Its [source](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/examples/discount.html) shows how a `wje-slider` updates a price. The [two-product example](https://lencys.github.io/wj-elements-admin-dashboard/examples/product-discount.html) wraps the slider in a custom `<product-discount>` tag. Change the chair’s discount and the lamp’s price stays the same.

## Put a chair on sale

1. Under **Products**, open the [Cove lounge chair](https://lencys.github.io/wj-elements-admin-dashboard/#/products/cove-lounge-chair). Each product has its own URL thanks to [`wje-router`](../api/router.md).
2. Select **Create promotion**. In the [dialog](../api/dialog.md), move the [slider](../api/slider.md) to 20%. The preview price drops from $269 to $215.20.
3. Pick a [badge color](../api/color-picker.md). You can also [choose a photo](../api/file-upload.md). The image stays in your browser.
4. Select **Save promotion**. A [`wje-toast`](../api/toast.md) confirms that the promotion is saved. The promotion stays in this tab and leaves existing orders unchanged.

Under **Frequently asked questions**, click **What does a promotion change?** The [`wje-accordion`](../api/accordion.md) expands the answer right on the product page.

## Check revenue after a payment

1. On **Overview**, note total revenue for the last 30 days.
2. Select **Pending** in the sidebar and click the row for **ORD-10427**. The customer ordered the chair at its original price.
3. In the [side panel](../api/sliding-container.md), set the [payment status](../api/select.md) to **Paid** and select **Save changes**.
4. Return to **Overview**. Revenue has increased by $269. Use **Reset demo** in the footer to restore the original data.

## Make it yours

- In [index.html](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/index.html), edit the [product card](../api/card.md) and FAQ in `<template id="product-detail">`. The promotion form is in `<template id="offer-form">`.
- [src/product.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/product.js) fills in the product details. [src/offer.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/offer.js) calculates the preview price and saves the promotion.
- To change a [Tabler icon](../api/icon.md), edit the `name` attribute on `<wje-icon>` in the HTML.
- [src/data.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/data.js) generates 180 days of orders. Amounts are in US cents.
- Change colors and dark mode in [src/style.css](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/style.css) using [CSS variables](../theming/css-variables.md).

[Source code and MIT license](https://github.com/lencys/wj-elements-admin-dashboard)
