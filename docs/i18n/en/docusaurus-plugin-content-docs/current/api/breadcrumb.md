---
title: 'Breadcrumb'
---

import Props from '@ionic-internal/component-api/v1-sk/breadcrumb/props.md';
import Events from '@ionic-internal/component-api/v1-sk/breadcrumb/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/breadcrumb/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/breadcrumb/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/breadcrumb/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/breadcrumb/slots.md';

<head>
  <title>Breadcrumbs | Navigation Route Segment</title>
  <meta
    name="description"
    content="Breadcrumb zobrazuje jeden segment navigačnej cesty v aplikácii a je potomkom elementu Breadcrumbs. Môže zobrazovať aj ikonu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Breadcrumb displays one segment of the navigation path in the application and is a descendant of the Breadcrumbs element. It can also display an icon.

:::note Note

For more information on using Breadcrumbs, navigate to the [**Breadcrumbs**](../breadcrumbs) element documentation.

:::

## Links And Disabled State

`wje-breadcrumb` can behave as a real link. The `href`, `target`, `rel`, and `download` attributes are synced to the internal `<a>` element, so the component works as a navigation link.

```html
<wje-breadcrumb href="/documents" target="_self">Documents</wje-breadcrumb>
```

When `disabled` is present, the breadcrumb removes `href` from the internal anchor, sets `aria-disabled="true"`, and prevents navigation as well as further click bubbling.

## Sizing

`--wje-breadcrumb-line-height` sets line-height on the `wje-breadcrumb` host element. The internal `.native-breadcrumb` link has separate tokens for line-height, margin, and padding:

```css
wje-breadcrumb {
  --wje-breadcrumb-line-height: 24px;
  --wje-breadcrumb-native-line-height: 20px;
  --wje-breadcrumb-native-margin: 0;
  --wje-breadcrumb-native-padding: 4px 12px;
}
```

`--wje-breadcrumb-margin` and `--wje-breadcrumb-padding` remain supported as compatible aliases for the native wrapper.

## When to use

Use `wje-breadcrumb` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent terminology for items across menus, breadcrumb and tabs.
- For deep structures, add auxiliary context (breadcrumb, title, icons).

## Attributes and properties

<Props />

## Events

<Events />

## Methods

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Slots

<Slots />
