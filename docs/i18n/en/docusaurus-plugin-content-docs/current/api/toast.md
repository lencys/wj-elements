---
title: 'Toast'
---

import Props from '@ionic-internal/component-api/v1-sk/toast/props.md';
import Events from '@ionic-internal/component-api/v1-sk/toast/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/toast/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/toast/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/toast/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/toast/slots.md';
import Stacked from '@site/static/usage/v1/toast/stacked/index.md';

<head>
  <title>Toast | An unobtrusive way to display short notifications</title>
  <meta
    name="description"
    content="Komponent Toast poskytuje nenápadný spôsob zobrazovania krátkych oznámení používateľovi. Sú navrhnuté tak, aby sa objavovali a mizli plynulo, čím sa zabezpečí, že sa dôležité informácie."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The Toast component provides an unobtrusive way of displaying short notifications to the user. They are designed to appear and disappear seamlessly, ensuring that important information reaches users without being intrusive.

## Stacked toasts and positions

Toast also supports a layered stack via the `stacked` attribute. Combined with `stack-position="top-center"` or
`stack-position="bottom-center"`, notifications are stored in the center of the screen, the newest one stays on top, and older
toasts shrink in the collapsed state. On hover, the stack expands to full size in the order in which they were created.
You can use the same stack mode in corners via `top-start`, `top-end`, `bottom-start` and `bottom-end`. In the demo below
you can change the mode, position and colour of the toast via the selects.

<Stacked />

## Stack configuration

- The `stacked` enables the new layered mode without changing the default behavior of regular toasts.
- The `stack-position` specifies the location of the stack. For centered mode, use `top-center` or `bottom-center`.
- The `stack-depth` specifies the number of visual levels in the collapsed state. The default value is `3`.

## Toast above a modal dialog

Toasts shown through `start()` appear above a native dialog opened with `showModal()`, including
`wje-dialog`. The close button of a toast with `closable` remains available, so users can dismiss
the message and continue in the open dialog. The stack uses the Popover API and follows dialogs as
they open or close; existing toasts continue counting down their remaining time.

Applications that create toasts through `start()` keep their existing `window.notify(...)` calls.
Inline toasts displayed only through the `open` attribute remain in their original content location.

## When to use

Use `wje-toast` when you need to immediately communicate a status, the result of an action, or the next step to the user.

## When not to use

Don't use multiple competing feedback channels at the same time for one event.

## Accessibility

Communicate message status through appropriate ARIA live regions and manage focus (open/close) for modal elements.

## Recommended practices

- Select the severity of the messages (info/success/warning/error) according to the real impact on the user.
- For blocking actions, prefer confirmation only where irreversible change is imminent.
- Set consistent timeouts so the user has time to read the message.
- For larger numbers of toasts, use `stacked` and appropriate `stack-depth` to keep the stack readable.
- For a centered stack, we recommend setting a uniform width via `--wje-toast-stack-width`.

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
