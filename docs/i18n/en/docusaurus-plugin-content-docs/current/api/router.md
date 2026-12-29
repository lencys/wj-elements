---
title: 'Router'
---

import Methods from '@wje-internal/component-api/v1/router/methods.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Router | Page navigation</title>
  <meta name="description" content="Use wje-router to map browser URLs to page components, nest routes and load modules on demand." />
</head>

<EncapsulationPill type="shadow" />

`wje-router` tracks the browser URL and history. It matches the current path to a [Route](route.md) and displays its page in the [Router Outlet](router-outlet.md). Use one router per application.

## Basic usage

Follow the **Member profile** [link](router-link.md). The router fills the `:id` segment of `/team/:id` with `42` from `param-id`. The `team-member` component reads `this.$route.params.id` and displays the ID in place of the team overview. Choose **Team** to bring `team-home` back into the same outlet.

The preview uses the embedded page URL as its `root`. The code below assumes an application served at `/` with WJ Elements loaded.

import BasicExample from '@site/static/usage/v1/router/basic/index.md';

<BasicExample />

The router uses `pushState`. Configure your server to return the application's entry page when a user opens `/team/42` directly. If your application has a base path, set the `root` attribute on `wje-router`. Use the `outlet` attribute to target a different element with a CSS selector.

## Methods

<Methods />
