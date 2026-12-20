---
title: 'Aside'
---

import Props from '@ionic-internal/component-api/v1-sk/aside/props.md';
import Events from '@ionic-internal/component-api/v1-sk/aside/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/aside/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/aside/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/aside/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/aside/slots.md';

<head>
  <title>Aside: additional side panel in the layout</title>
  <meta
    name="description"
    content="Komponent wje-aside predstavuje bočný doplnkový stĺpec layoutu pre navigáciu, filtre alebo pomocný obsah popri elemente wje-main."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

The `wje-aside` is a layout element for additional content next to `wje-main`. It is most often used for secondary navigation, filters, summary, status bar or auxiliary actions.

## Example of use in layout

The sample below shows more common layout combinations with `wje-container`, `wje-header`, `wje-main` and `wje-footer`. In particular, watch the `width` attribute, which determines the width of the side column in a particular layout.

import LayoutBasic from '@site/static/usage/v1/layout/basic/index.md';

<LayoutBasic />

## What's worth thinking about

- The content is inserted via the default slot.
- The `width` sets the CSS variable `--wje-aside-width`, the resulting width of the panel.
- For the `fixed` component on desktop breakpoints, it uses `position: fixed`.
- The `top` is applied along with `fixed` and sets the top offset via `--wje-aside-top`.
- On smaller viewports, the aside is hidden by default. The `top-start` variant and the `open` class deal with the layout, not the actual state logic of the component.

## Accessibility

- Use it where secondary content actually makes sense alongside `main`, not instead of it.
- Maintain the logical structure of the document and the order of focusable elements.
- If it appears on mobile as a slide-out panel managed by a parent application, be sure to handle focus management at the level of that parent logic.

## Recommended practices

- Be conscious of the width based on the type of content; a stable fixed width is often sufficient for navigation, but a tokenized CSS variable is worthwhile for richer content.
- If you use `fixed`, always keep `top` in mind so that the aside does not overlap with the fixed header.
- On mobile, test the behaviour separately; default desktop layout does not automatically mean a good mobile UX.
- Use the sidebar for supplemental content, not what's critical to completing the user's main task.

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
