---
title: 'Status'
---

import Props from '@ionic-internal/component-api/v1-sk/status/props.md';
import Events from '@ionic-internal/component-api/v1-sk/status/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/status/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/status/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/status/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/status/slots.md';

<head>
  <title>Status | Display status or indicator</title>
  <meta
    name="description"
    content="Komponent Status slúži na zobrazenie stavu alebo indikátora, ktorý môže byť použitý na vizuálne označenie rôznych stavov v aplikácii."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Status` component is used to display a status or indicator that can be used to visually indicate different states in the application. For example, user login status, network connection status, or other indicators that are important to the user interface.

It can also be customized by setting different sizes or types to suit the needs of the application design.

## Basic use

The sample shows the status in its simplest form, i.e. as a short status element without additional content.

import Basic from '@site/static/usage/v1/status/basic/index.md';

<Basic />

## Slots

The sample shows how to add additional content to the status, such as an icon or secondary text, via slots.

import Slot from '@site/static/usage/v1/status/slots/index.md';

<Slot />

## Size

This sample shows how resizing will affect the layout and visual hierarchy of the `wje-status` component.

import Size from '@site/static/usage/v1/status/size/index.md';

<Size />

## Status types

This sample shows how to display a status indicator or additional status content for the `wje-status` component.

import Types from '@site/static/usage/v1/status/types/index.md';

<Types />

## When to use

Use `wje-status` when you need to immediately communicate a status, the result of an action, or the next step to the user.

## When not to use

Don't use multiple competing feedback channels at the same time for one event.

## Accessibility

Communicate message status through appropriate ARIA live regions and manage focus (open/close) for modal elements.

## Recommended practices

- Select the severity of the messages (info/success/warning/error) according to the real impact on the user.
- For blocking actions, prefer confirmation only where irreversible change is imminent.
- Set consistent timeouts so the user has time to read the message.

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
