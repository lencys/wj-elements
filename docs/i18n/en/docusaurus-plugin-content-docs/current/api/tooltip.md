---
title: 'Tooltip'
---

import Props from '@ionic-internal/component-api/v1-sk/tooltip/props.md';
import Events from '@ionic-internal/component-api/v1-sk/tooltip/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/tooltip/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/tooltip/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/tooltip/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/tooltip/slots.md';

<head>
  <title>Tooltip | Mouseover popup tooltip</title>
  <meta
    name="description"
    content="Element Tooltip slúži na zobrazovanie vyskakovacej nápovedy pri nájazde myšou a je ho možné pripojiť k rôznym elementom webovej stránky."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `Tooltip` element is used to display a popup tooltip on mouseover and can be attached to various elements of a web page. It is easily customizable with attributes for content and location. The tooltip appears when the user hovers the mouse over the target element, and disappears when the mouse leaves the element.

## Basic Usage

The sample shows a tooltip in its basic use, i.e. as a short additional context to the target element.

import Basic from '@site/static/usage/v1/tooltip/basic/index.md';

<Basic />

## Text and formatting

The component treats `content` and new strings returned by `beforeShow()` as [sanitized HTML](../intro/next.md#content-safety). A `<strong>` tag emphasizes text and embedded styles are removed. To display an API name literally, including any tags, create a text node and return its HTML serialization.

```js
tooltip.beforeShow = () => {
  const label = document.createElement('span');
  label.textContent = item.name;
  return label.innerHTML;
};
```

## When to use

Use `wje-tooltip` when you need to instantly communicate a status, the result of an action, or the next step to the user.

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
