---
title: 'Avatar'
---

import Props from '@ionic-internal/component-api/v1-sk/avatar/props.md';
import Events from '@ionic-internal/component-api/v1-sk/avatar/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/avatar/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/avatar/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/avatar/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/avatar/slots.md';

<head>
  <title>Avatar: a visual representation of a person, team or object</title>
  <meta
    name="description"
    content="Komponent wje-avatar zobrazuje profilový obrázok, iniciály alebo ikonu a podporuje doplnkové sloty pre status a sekundárny obsah."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `wje-avatar` is used to quickly visually identify a person, team, brand or other object. It can display an image or other embedded content, fallback initials from `label` and additional slots for icon, status and secondary content.

## Basic usage

In this demo, the three most important modes are side by side: avatar with picture, with initials and with icon. It's a quick overview that `wje-avatar` is not just a profile picture, but a general identification wrapper.

import Basic from '@site/static/usage/v1/avatar/basic/index.md';

<Basic />

## Avatar size

The example demonstrates that the `size` attribute changes the dimensions of the wrapper itself. The same image or content is thus adapted without changing the internal markup.

import Size from '@site/static/usage/v1/avatar/size/index.md';

<Size />

## Avatar size with initials

The same size variations also work in initials mode. If the `initials` boolean attribute is present, the component will prioritize the render initials over the default content.

import SizeInitials from '@site/static/usage/v1/avatar/size-initials/index.md';

<SizeInitials />

## Avatar with icon

If you want to use the avatar as a small status or action marker rather than a profile photo, put the icon in the `icon` slot.

import Icon from '@site/static/usage/v1/avatar/icon/index.md';

<Icon />

## Avatar with initials

This is a typical fallback scenario. The component takes text from `label`, generates initials from it and automatically calculates contrasting background and text colors.

import Initials from '@site/static/usage/v1/avatar/initials/index.md';

<Initials />

## Avatar with status

For example, `wje-status` is inserted into the `status` slot, which is displayed in one of the four corners according to `status-placement`. This is handy for online status, verification or other small indicators.

import Status from '@site/static/usage/v1/avatar/status/index.md';

<Status />

## Avatar as dropdown trigger

Here's an important compositional nuance: the `wje-avatar` is inserted into the `trigger` slot of the `wje-dropdown` component. The `placement`, `trigger` and `offset` attributes thus belong to the dropdown, not the avatar.

import Dropdown from '@site/static/usage/v1/avatar/dropdown/index.md';

<Dropdown />

## Avatar with tooltip

This demonstration is also based on a composition with a different component. Tooltip doesn't add an avatar by itself; you get it by using the avatar as the target content of `wje-tooltip`.

import Tooltip from '@site/static/usage/v1/avatar/tooltip/index.md';

<Tooltip />

## Group of avatars

This sample shows the boundary between the capabilities of a component and the capabilities of the surrounding layout. The `wje-avatar` has no built-in group wrapper or group API; overlapping multiple avatars is handled via an external container and CSS.

import Group from '@site/static/usage/v1/avatar/group/index.md';

<Group />

## CSS custom variables

If you need to adjust dimensions, typography, or colors without changing the markup, reach for the component's CSS variables.

import CssProperties from '@site/static/usage/v1/avatar/theming/css-properties/index.md';

<CssProperties />

## What's worth thinking about

- `label` + `initials` is the most practical fallback without an image.
- The `status-placement` controls the position of the `status` slot in one of the four corners.
- The default slot holds the main content, the other slots are for `icon`, `status` and `secondary`.
- The `isImage()` helper can detect if `wje-img` is present in the avatar.
- Actual clicks, hover or menu opening is usually handled by a parent component, such as `wje-dropdown` or `wje-tooltip`.

## Accessibility

- If using an image, provide meaningful alternative text on the embedded `img` or `wje-img`.
- If you use initials, set `label`; the component also uses it for `aria-label` on the guest.
- For an avatar used as a dropdown or tooltip trigger, think about the accessibility of the parent component, since the interaction is handled there.

## Recommended practices

- For a fallback without an image, use the combination `label` + `initials`.
- If the avatar is part of an action or menu trigger, don't leave the user without text context nearby.
- For groups of avatars, handle overlap and "ring" effect via external CSS, not via expectations of the built-in group API.
- Use secondary content in the `secondary` slot only when its location and meaning in your layout is clear; the component does not give it complex layout logic.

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
