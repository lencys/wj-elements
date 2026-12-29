---
title: 'Router Link'
---

import Slots from '@wje-internal/component-api/v1/router-link/slots.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Router Link | Links to named routes</title>
  <meta name="description" content="Use wje-router-link to generate a link from a route name and its parameters." />
</head>

<EncapsulationPill type="shadow" />

`wje-router-link` connects a link to a named [Route](route.md). Place an `a` element with descriptive text in the default slot. The [Router](router.md) sets its `href` and adds the `active` class to `wje-router-link` when the route is active.

## Link to a detail page

```html
<wje-router-link route="member" param-id="42">
  <a>Team member profile</a>
</wje-router-link>
```

For the `member` route with the path `/team/:id`, the value of `param-id` fills the `:id` segment. The resulting link points to `/team/42`. Use `query-*` attributes such as `query-tab="projects"` for additional query parameters.

## Slots

<Slots />
