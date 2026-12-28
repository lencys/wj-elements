---
title: 'Infinite-scroll'
---

import Props from '@ionic-internal/component-api/v1-sk/infinite-scroll/props.md';
import Events from '@ionic-internal/component-api/v1-sk/infinite-scroll/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/infinite-scroll/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/infinite-scroll/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/infinite-scroll/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/infinite-scroll/slots.md';

<head>
  <title>Infinite Scroll | Infinite Scroll Component</title>
  <meta
    name="description"
    content="Infinite Scroll umožňuje implementovať dynamické načítavanie dát, keď používatelia prechádzajú väčším množstvom obsahu."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Infinite Scroll allows you to implement dynamic data loading as users scroll through more content. The element allows you to view any content from a selected endpoint without requiring further interaction, such as clicking the "Load more" button or a link to the next page. The component also displays a loader indicator to inform users when new content is being loaded.

import Basic from '@site/static/usage/v1/infinite-scroll/basic/index.md';

<Basic />

## Templates and API data

Define the row structure in your application using `<template iterate>` or `infiniteScrollTemplate`. Keep user input out of the template source and API endpoint. The `url` attribute accepts relative addresses and HTTP(S). The application decides which servers to trust.

The component clones the first template element for each row. A binding such as `{{user.name}}` reads a string, number or boolean from the row's own fields. Missing fields render as empty text. The value `<em>QA</em>` appears literally, including in the `content` of `wje-tooltip`. For emphasis, put `<em>{{user.name}}</em>` in the template.

- Bind text attributes such as `title`, `label`, `value`, `data-*`, `aria-*` or a custom element's `post-id`. The component validates link `href` and image and icon `src` values after substituting all fields.
- Unsupported dynamic attributes, including `style`, `on*` and `srcdoc`, are omitted. Keep placeholders out of scripts, styles and SVG markup. Static template attributes remain intact.
- In a custom `customForeach`, use `dataToHtml(item)` or create DOM nodes and assign `textContent`. The application controls how its own renderers and nested custom elements process the data.

## Number of items loaded (size)

The `size` attribute defines the number of items each time new content is loaded.

import Size from '@site/static/usage/v1/infinite-scroll/size/index.md';

<Size />

## Card

The Infinite scroll element can be used in combination with any Elements element. For example `Card`.

import Card from '@site/static/usage/v1/infinite-scroll/card/index.md';

<Card />

## Custom data

The example supplies rows through `setCustomData` and groups them by date in `customForeach`. The first heading shows how `dataToHtml` displays markup in the `title` field as text.

import Custom from '@site/static/usage/v1/infinite-scroll/custom/index.md';

<Custom />

## When to use

Use `wje-infinite-scroll` when you want to solve a given UI problem consistently within the WebJET design system.

## When not to use

Do not use a component outside of its responsibility; in an unusual case, prefer to assemble multiple smaller components.

## Accessibility

Check keyboard controls, focus states, contrast and clear naming of interactive elements.

## Recommended practices

- Prefer API component over manual DOM interventions.
- Stick to design tokens and consistent naming conventions.
- Before deployment, test the component in real data scenarios.

## Attributes and properties

<Props />

## Events

<Events />

## Metódy

<Methods />

## CSS shadow parts

<Parts />

## CSS custom variables

<CustomProps />

## Sloty

<Slots />
