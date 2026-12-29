---
title: 'Route'
---

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Route | Route definitions</title>
  <meta name="description" content="Use wje-route to associate a named URL path with a page component." />
</head>

<EncapsulationPill type="shadow" />

Place `wje-route` inside a [Router](router.md). The `name` attribute identifies the route for navigation, `path` defines the URL pattern and `component` selects the page displayed in the [Router Outlet](router-outlet.md).

## A path with a parameter

```html
<wje-route name="member" path="/team/:id" component="team-member"></wje-route>
```

At `/team/42`, the router displays the registered `team-member` element. The element can read `42` from `this.$route.params.id`. To load the component when the route is entered, supply a module path such as `component="/pages/team-member.js"` instead of the tag name.

Routes can be nested. A relative child path extends the parent path, while a path starting with `/` starts at the root.
