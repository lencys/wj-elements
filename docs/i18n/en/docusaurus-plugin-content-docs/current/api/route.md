---
title: Route
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

import Props from '@ionic-internal/component-api/v1-sk/route/props.md';
import Events from '@ionic-internal/component-api/v1-sk/route/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/route/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/route/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/route/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/route/slots.md';

{' '}

<title>Route | API Route Component for WebJET Elements</title>
<meta
    name="description"
    content="Komponenta Route vykreslí zvolený komponent keď sa hodnota v jeho vlastnosti url zhoduje s URL v prehliadači."
  />

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Route component renders the selected component when the value in its `url` property matches the URL in the browser.

## Navigation Hooks

Navigation hooks can be used to perform tasks or act as navigation guards. Hooks are used by providing functions to the `beforeEnter` and `beforeLeave` properties on each `ion-route`. Returning `true` allows navigation to proceed, while returning `false` causes it to be cancelled. Returning an object of type `NavigationHookOptions` allows you to redirect navigation to another page.

## Interfaces

```typescript
interface NavigationHookOptions {
  /**
   * A valid path to redirect navigation to.
   */
  redirect: string;
}
```

## When to use

Use `wje-route` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent item terminology across menus, breadcrumb and tabs.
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
