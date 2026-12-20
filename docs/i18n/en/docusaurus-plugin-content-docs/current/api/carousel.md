---
title: 'Carousel'
---

import Props from '@ionic-internal/component-api/v1-sk/carousel/props.md';

import Events from '@ionic-internal/component-api/v1/carousel/events.md';

import Methods from '@ionic-internal/component-api/v1-sk/carousel/methods.md';

import Parts from '@ionic-internal/component-api/v1-sk/carousel/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/carousel/custom-props.md';

import Slots from '@ionic-internal/component-api/v1/carousel/slots.md';
import EncapsulationPill from '@components/page/api/EncapsulationPill';
import Basic from '@site/static/usage/v1/carousel/basic/index.md';
import Pagination from '@site/static/usage/v1/carousel/pagination/index.md';
import NoLoop from '@site/static/usage/v1/carousel/no-loop/index.md';
import Dialog from '@site/static/usage/v1/carousel/dialog/index.md';
import Thumbnail from '@site/static/usage/v1/carousel/thumbnail/index.md';
import Spacing from '@site/static/usage/v1/carousel/spacing/index.md';
import FivePerPage from '@site/static/usage/v1/carousel/five-per-page/index.md';
import ContinuousLoop from '@site/static/usage/v1/carousel/continuous-loop/index.md';
import CustomLayout from '@site/static/usage/v1/carousel/custom-layout/index.md';
import Split from '@site/static/usage/v1/carousel/split/index.md';

<head>
  <title>Card | Card format container</title>
  <meta
    name="description"
    content="**Carousel** je element, ktorý zobrazuje viacero položiek, ako sú obrázky alebo aktualizácie noviniek, rotujúcim spôsobom."
  />
</head>

<EncapsulationPill type="shadow" />

A **Carousel** is an element that displays multiple items, such as images or news updates, in a rotating fashion.

## Basic usage

The demo shows the simplest carousel with a few slides and default controls. Observe especially the basic behavior of the transition between items.

<Basic />

## Paginaton

The demo turns on pagination elements to make it clear how the user can move between slides even without gestures or arrows.

<Pagination />

## No loop

The demonstration turns off infinite cycling. This makes the first and last slide function as the actual borders of the carousel.

<NoLoop />

## Dialogue

The sample inserts a carousel into the dialog, so it is good to see the behavior of the component in the limited space of the overlay.

<Dialog />

## Thumbnail image

The preview adds thumbnails to the carousel, which act as secondary navigation between slides.

<Thumbnail />

## Offset

The demo works with spacing between slides and around the viewport to see how the rhythm and density of the layout changes.

<Spacing />

## Five slides per page

The sample uses `slide-per-page="5"`, so that the carousel displays exactly five sibling items on one viewport. The width is also calculated with the gap between items, so five cards together fill 100% of the width without overflow. In a classic `loop` the carousel returns to the beginning after the last full view.

<FivePerPage />

## Continuous loop

If you add `continuous-loop`, the multi-item carousel behaves like an infinite strip on the edges. So after `10` you can see `1 2 3 4`, instead of immediately jumping back to the first full view.

<ContinuousLoop />

## One slide with custom layout

The sample leaves `slide-per-page="1"` and inserts a custom five-card grid into a single `wje-carousel-item`. The wrapper stretches to the full width of the slide without the need for a fixed carousel width or additional width hacks in the application.

<CustomLayout />

## Distribution

The preview divides the space so that multiple slides can be seen at once. Suitable for galleries or reports with higher information density.

<Split />

## When to use

Use `wje-carousel` to display content that improves the readability, scannability, or context of the information.

## When not to use

Do not use it as a substitute for structured data where precise interaction is needed.

## Accessibility

Add alternative text for images, legible contrasts and text equivalents for icons without description.

## Recommended practices

- Compress media and use lazy loading for large lists.
- Keep information priorities consistent for tabs and lists.
- Do not repeat the same information in text and icon at the same time with no added value.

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
