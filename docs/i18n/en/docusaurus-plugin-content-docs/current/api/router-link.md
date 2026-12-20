---
title: 'Router Link'
---

import Props from '@ionic-internal/component-api/v1-sk/router-link/props.md';
import Events from '@ionic-internal/component-api/v1-sk/router-link/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/router-link/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/router-link/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/router-link/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/router-link/slots.md';

<head>
  <title>Router Link | Router Navigation Component</title>
  <meta
    name="description"
    content="Router link komponenta slúži ako prispôsobiteľný link navrhnutý na použitie v navigácii naprieč aplikáciou."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The router link component serves as a customizable link designed for use in navigation across the application.

:::note
For more information on using Router Link, go to [**Router**](./router.md) in the documentation.
:::

## When to use

Use `wje-router-link` when the user needs to navigate the application or transition between states/screens.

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
