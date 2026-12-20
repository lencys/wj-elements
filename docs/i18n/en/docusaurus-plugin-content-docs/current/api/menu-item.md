---
title: 'MenuItem'
---

import Props from '@ionic-internal/component-api/v1-sk/menu-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/menu-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/menu-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/menu-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/menu-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/menu-item/slots.md';

<head>
  <title>MenuItem | Element to display items in the Menu item</title>
  <meta
    name="description"
    content="MenuItem je podriadený elementu Menu. a predstavuje navigačnú položku v jeho vnútri. Môže zobrazovať podmenu s ďalšími navigačnými položkami a tiež umožňuje zobrazenie ikon."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The MenuItem is a child of the [Menu.](./menu.md) element and represents a navigation item within it. It can display a submenu with additional navigation items and also allows icons to be displayed.
For examples of using MenuItem, go to the [**Menu**] element documentation page(./menu).

## Basic use

This sample shows `wje-menu-item` in its most common context: as part of an active `wje-menu` with icons, separators and nested submenu items.

import Basic from '@site/static/usage/v1/menu-item/basic/index.md';

<Basic />

## No variants

With nav style, it is important to observe how items behave when nested, checked state and the combination of `start`, `end` and `submenu` slots.

import Nav from '@site/static/usage/v1/menu-item/nav/index.md';

<Nav />

## When to use

Use `wje-menu-item` when the user needs to navigate the application or transition between states/screens.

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
