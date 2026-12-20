---
title: Web Components for business apps
description: Explore 90+ WJ Elements Web Components for HTML, React and Vue. Build an org chart from JSON and edit a working example in your browser.
sidebar_label: Home
slug: /
hide_table_of_contents: true
---

import Link from '@docusaurus/Link';
import DocsCards from '@components/global/DocsCards';
import OrgChartExample from '@site/static/usage/v1/orgchart/json/index.md';

<head>
  <script type="module" src="/wje-set-base-path.js"></script>
  <script type="module" src="/wje-elementy/wje-master.js"></script>
  <link rel="stylesheet" href="/wje-elementy/light.css" />
  <link rel="stylesheet" href="/wje-elementy/dark.css" />
  <link rel="stylesheet" href="/wje-elementy/styles.css" />
</head>

Build an admin dashboard with 90+ native Web Components. The same HTML tags work in plain JavaScript, React and Vue.

Start with [Forma, a free admin dashboard template](intro/admin-dashboard.md), or try a single component below.

Try filtering the [org chart](api/orgchart.md) by team. To add a colleague, edit `team.json` in StackBlitz.

<p>
  <wje-button color="primary" href="https://elements.webjet.sk/usage/v1/orgchart/json/demo.html">View live demo</wje-button>{' '}
  <wje-button fill="outline" color="primary" href="https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json">Edit in StackBlitz</wje-button>
</p>

<intro-end />

<OrgChartExample />

<DocsCards className="getting-started">
  <Link to="/intro/install/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="world-download" size="large"></wje-icon>
        <wje-card-title>Installation</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Add your first component with npm or load it directly in HTML from a CDN.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/components/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="layout-dashboard" size="large"></wje-icon>
        <wje-card-title>Components</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Explore the demos and copy example code for JavaScript, React or Vue.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/api/layout/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="layout" size="large"></wje-icon>
        <wje-card-title>Page layout</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Build a page with a header, sidebar and main content area.</p>
      </wje-card-content>
    </wje-card>
  </Link>
  <Link to="/theming/basics/">
    <wje-card>
      <wje-card-header>
        <wje-icon name="brush" size="large"></wje-icon>
        <wje-card-title>Themes and styles</wje-card-title>
      </wje-card-header>
      <wje-card-content>
        <p>Use CSS variables to change colors and fonts in the light and dark themes.</p>
      </wje-card-content>
    </wje-card>
  </Link>
</DocsCards>

## More examples

- Let users [search a long list](api/select.md) with the `find` attribute. If the list extends beyond a dialog, use `portaled` to keep it visible.
- [Build a folder tree](api/tree.md) by nesting `wje-tree-item` elements. Use `::part(toggle)` to style the control that expands each branch.

## License

The [WJ Elements library](https://github.com/lencys/wj-elements) is available under the MIT license. The documentation is licensed under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0).
