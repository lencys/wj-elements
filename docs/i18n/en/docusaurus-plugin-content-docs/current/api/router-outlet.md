---
title: 'Router Outlet'
---

<head>
  <title>Router Outlet | Displaying the active page</title>
  <meta name="description" content="Use wje-router-outlet to display the active route and animate transitions between pages." />
</head>

The [Router](router.md) inserts the component for the active [Route](route.md) into `wje-router-outlet`. Navigating to a different page replaces the previous content. Keep persistent navigation outside the outlet.

## Transitions between pages

```html
<wje-router-outlet animation="fade"></wje-router-outlet>
```

The `fade` transition changes the opacity of the pages. The library also includes `slide-fade` and `bounce` styles. Omit `animation` to replace the page immediately.
