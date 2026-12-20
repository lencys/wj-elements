---
title: 'Tab'
---

import Props from '@ionic-internal/component-api/v1-sk/tab/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tab/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tab/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tab/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tab/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tab/slots.md';

<head>
  <title>Tab | Tab navigation button</title>
  <meta
    name="description"
    content="Komponent Tab je podriadeným komponentom TabGroup a slúži ako tlačidlo navigácie založenej na záložkách. Používa sa v kombinácii s elementom TabPanel."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Tab` component is a child of the [TabGroup](tab-group.md) component and serves as a tab-based navigation button. It is used in combination with the [TabPanel](tab-panel.md) element.

:::note
For examples of using the `Tab` component, go to the documentation [**TabGroup**](tab-group.md).
:::

## When to use

Use `wje-tab` when the user needs to navigate the application or transition between states/screens.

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
