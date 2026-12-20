---
title: 'Dropdown'
---

import Props from '@ionic-internal/component-api/v1-sk/dropdown/props.md';
import Events from '@ionic-internal/component-api/v1-sk/dropdown/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/dropdown/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/dropdown/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/dropdown/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/dropdown/slots.md';

<head>
  <title>Dropdown | WebJET Element to display the context menu</title>
  <meta
    name="description"
    content="Dropdown element slúži na zobrazenie kontextového menu po kliknutí na tlačidlo. Umožňuje používateľovi zvoliť jednu z preddefinovaných možností."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Dropdown element is used to display the context menu after clicking the button. Allows the user to select one of the predefined options. It contains a [Button](./button.md) element that acts as an activator and a [Menu](./menu.md) element with content in the form of individual [MenuItem.](./menu-item.md) items.

## Basic usage

The sample shows a basic dropdown with the trigger and menu contents. It's a good starting point for a normal action or navigation menu.

import Basic from '@site/static/usage/v1/dropdown/basic/index.md';

<Basic />

## Keeping the panel open

The boolean `stay-open` attribute prevents dismissal when clicking outside the dropdown or on the mobile bottom sheet backdrop.
It also works with `portaled`. The attribute is absent by default, so existing dropdowns continue to close on outside clicks.
The `stayOpen` JavaScript property can change this setting while open without re-rendering the content; setting it to `false` removes the attribute.

The application provides the X button and calls `onClose()` from its handler, as shown below. Closing through the trigger, a menu item, or `onClose()` still works.
With `trigger="hover"`, the panel still closes on mouse leave. The attribute itself does not add Escape key handling.

```html
<wje-dropdown id="help-dropdown" stay-open portaled>
  <wje-button slot="trigger">Help</wje-button>
  <div>
    <wje-button id="close-help" label="Close">×</wje-button>
    <p>The help panel stays open while you work on the page.</p>
  </div>
</wje-dropdown>
```

```js
const dropdown = document.querySelector('#help-dropdown');
const close = dropdown.querySelector('#close-help');
close.addEventListener('wje-button:click', () => dropdown.onClose());
```

## Mobile bottom sheet

The sample switches the dropdown to a mobile presentation with `mobile-presentation="bottom-sheet"` and `mobile-break-point`.
The backdrop and sheet panel can be styled with CSS custom properties directly on the dropdown usage.
On mobile, the content is portaled outside the original layout so it is not clipped by containers with `overflow: hidden`.
The backdrop is available through the exported `backdrop` part and the panel through `popup-native`.

import MobileSheet from '@site/static/usage/v1/dropdown/mobile-sheet/index.md';

<MobileSheet />

## Nested dropdown in the dialog

The demo uses a dropdown as the place from where the user opens a dialog with another dropdown.
Clicking on an item in a nested dropdown closes only the inner dropdown and leaves the parent dropdown open.

import OpenDialog from '@site/static/usage/v1/dropdown/open-dialog/index.md';

<OpenDialog />

## Display on hover

The sample switches the dropdown from a click to a hover to see both the difference in behavior and the appropriateness of this pattern.

import Hover from '@site/static/usage/v1/dropdown/hover/index.md';

<Hover />

## Dropdown with tooltip

This sample shows how to use the `wje-dropdown` component together with a tooltip to add a short context.

import Tooltip from '@site/static/usage/v1/dropdown/tooltip/index.md';

<Tooltip />

## Dropdown with avatar

The demo uses an avatar as a dropdown trigger, which is a typical pattern for profile menus and user actions.

import Avatar from '@site/static/usage/v1/dropdown/inner-avatar/index.md';

<Avatar />

## When to use

Use `wje-dropdown` when you need to immediately communicate the status, result of an action, or next step to the user.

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
