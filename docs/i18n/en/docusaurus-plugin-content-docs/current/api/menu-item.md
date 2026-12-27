---
title: 'MenuItem'
---

import Props from '@ionic-internal/component-api/v1/menu-item/props.md';
import Events from '@ionic-internal/component-api/v1/menu-item/events.md';
import Methods from '@ionic-internal/component-api/v1/menu-item/methods.md';
import Parts from '@ionic-internal/component-api/v1/menu-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/menu-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/menu-item/slots.md';

<head>
  <title>MenuItem | Element to display items in the Menu item</title>
  <meta
    name="description"
    content="Use a menu item as a native link, an action or a submenu trigger."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

A `wje-menu-item` represents an action, a link or a submenu trigger in a [Menu](./menu.md).

## Links and submenus

An item with `href` renders a native link and forwards `target`, `rel` and `aria-current`. Items with `route` use the router.
An item with a `submenu` slot opens a submenu. Disabled items cannot be activated and are skipped during keyboard navigation.

The [menu example](./menu.md) uses two optional CSS properties to rotate the chevron. With neither property set, its original direction is preserved.
The open state uses `--wje-menu-item-submenu-rotation-expanded` when supplied and falls back to `--wje-menu-item-submenu-rotation`.

## Basic use

This sample shows `wje-menu-item` in its most common context: as part of an active `wje-menu` with icons, separators and nested submenu items.

import Basic from '@site/static/usage/v1/menu-item/basic/index.md';

<Basic />

## Nav variant

With nav style, it is important to observe how items behave when nested, checked state and the combination of `start`, `end` and `submenu` slots.

import Nav from '@site/static/usage/v1/menu-item/nav/index.md';

<Nav />

## When to use

Use `wje-menu-item` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Mark one item per menu as the current page.

```html
<wje-menu active aria-label="Navigation">
  <wje-menu-item href="/" aria-current="page">Home</wje-menu-item>
  <wje-menu-item href="/contact">Contact</wje-menu-item>
</wje-menu>
```

For links, the component moves `aria-current` to the anchor with the `menuitem` role. Style the outer element with role `none` using `wje-menu-item[data-current]`. Update any existing `wje-menu-item[aria-current]` selectors.

Read the state through `item.ariaCurrent`. When the page changes, set `item.ariaCurrent = null` on the previous item and `item.ariaCurrent = 'page'` on the new one. You can also use `setAttribute` and `removeAttribute`. Updates preserve focus. Items without a native link retain `aria-current` on the component itself.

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
