---
title: Forma – store admin dashboard template
description: Start a free Web Components admin dashboard with WJ Elements. Explore revenue charts, orders, customers, products and CSV export.
sidebar_label: Admin Dashboard
image: /img/forma-dashboard.png
---

Forma is a free starter built with plain JavaScript and Vite. It runs in your browser with sample data from a fictional homeware store.

[**Open the live demo**](https://lencys.github.io/wj-elements-admin-dashboard/) · [Use this template](https://github.com/lencys/wj-elements-admin-dashboard/generate) · [Edit in StackBlitz](https://stackblitz.com/github/lencys/wj-elements-admin-dashboard?file=src%2Fmain.js)

[![Forma dashboard with a revenue chart, sales channels and recent orders](/img/forma-dashboard.png)](https://lencys.github.io/wj-elements-admin-dashboard/)

## See how a payment changes revenue

1. On **Overview**, note the total revenue for the last 30 days.
2. Select **Pending** in the sidebar and click the row for **ORD-10427**.
3. In the side panel, change the status to **Paid** and select **Save changes**.
4. Return to **Overview**. Revenue has increased by $269. Use **Reset demo** in the footer to restore the original data.

The dashboard compares two periods of equal length. Only paid orders contribute to revenue. CSV exports respect your filters and sort order across all pages.

## Run locally

Use Node.js 24. If you created your own repository with **Use this template**, substitute its URL in the first command.

```sh
git clone https://github.com/lencys/wj-elements-admin-dashboard.git
cd wj-elements-admin-dashboard
npm ci
npm run dev
```

Open the URL Vite prints. Run `npm test` to verify the calculations and exports. Run `npm run build` to prepare the `dist` directory for static hosting.

## Make it yours

- [src/main.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/main.js) handles navigation and events. A row opens a [sliding panel](../api/sliding-container.md). A [select](../api/select.md) changes the payment status.
- [src/views.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/views.js) combines HTML tables with [cards](../api/card.md) and [pagination](../api/pagination.md). The charts in `src/charts.js` use SVG.
- [src/data.js](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/data.js) generates 180 days of orders. Amounts are in US cents. Replace both the data source and the local status storage when you connect your own API.
- Change colors, layout and dark mode in [src/style.css](https://github.com/lencys/wj-elements-admin-dashboard/blob/main/src/style.css) using [CSS variables](../theming/css-variables.md).

[Source code and MIT license](https://github.com/lencys/wj-elements-admin-dashboard)
