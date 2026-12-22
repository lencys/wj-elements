---
title: 'Pagination'
---

import Props from '@ionic-internal/component-api/v1/pagination/props.md';
import Events from '@ionic-internal/component-api/v1/pagination/events.md';
import Methods from '@ionic-internal/component-api/v1/pagination/methods.md';
import Parts from '@ionic-internal/component-api/v1/pagination/parts.md';
import CustomProps from '@ionic-internal/component-api/v1/pagination/custom-props.md';
import Slots from '@ionic-internal/component-api/v1/pagination/slots.md';

<head>
  <title>Pagination | Pagination component in applications</title>
  <meta
    name="description"
    content="API dokumentácia pre wje-pagination vrátane odporúčaného použitia, atribútov, udalostí, metód, možností štýlovania a slotov."
  />
</head>

The `Pagination` component is used to display pagination in applications. It allows users to navigate between different pages of content, improving the user experience when browsing large amounts of data.

## Basic use

The sample represents the simplest pagination with default controls and page view.

import Basic from '@site/static/usage/v1/pagination/basic/index.md';

<Basic />

## Max pages

The preview limits the number of pages displayed at a time, so you can clearly see the truncation of longer pagination.

import MaxPages from '@site/static/usage/v1/pagination/max-pages/index.md';

<MaxPages />

## Pages around the current page

`sibling-count` sets how many page numbers appear on each side of the current page.
The first and last pages stay available. The range shifts near either end.
Use `0` to hide adjacent numbers in the middle of the range. Set `siblingCount`
to `null` to restore the `max-pages` behavior.

This example starts on page six (`page="5"`). It reduces the count on each side
from two to one in a narrow viewport. The `previous-icon` and `next-icon` slots
change the icons while preserving the accessible button names.

import SiblingCount from '@site/static/usage/v1/pagination/sibling-count/index.md';

<SiblingCount />

## Round

The preview changes the shape of the pagination elements to a round variant, which will affect the overall visual character of the navigation.

import Round from '@site/static/usage/v1/pagination/round/index.md';

<Round />

## First, Last Buttons

The demonstration focuses on the button form of pagination, where the actions of the previous and next page dominate.

import Buttons from '@site/static/usage/v1/pagination/buttons/index.md';

<Buttons />

## Show info

The preview adds textual status information to the pagination, such as the current page or range of results.

import Info from '@site/static/usage/v1/pagination/info/index.md';

<Info />

## Responsive layout

When the component is narrower than 768 px (`md`), it automatically separates
the page-size selector and item range into a summary row and places page
navigation below it. A CSS container query makes the component respond to its
own available width without a responsive attribute or JavaScript.

Spacing and dimensions can be changed with CSS custom properties. Individual
elements can be targeted with `::part()`, for example
`wje-pagination::part(page-size-label)` or
`wje-pagination::part(page-button)`.

import Responsive from '@site/static/usage/v1/pagination/responsive/index.md';

<Responsive />

## When to use

Use `wje-pagination` for lists and tables whose results are divided into
multiple pages. It renders navigation, an optional item range, and an optional
page-size selector; loading the data remains the parent application's
responsibility.

## When not to use

Don't just use it as a visual decorative element without interaction. In this case, give priority to the presentation components.

## Accessibility

The component uses a navigation role, named previous and next actions, and
`aria-current="page"` for the active page. When multiple paginations appear on
the same screen, give each one a descriptive `aria-label`.

## Recommended practices

- Limit the number of visible page buttons with `max-pages` for large result sets.
- Prevent duplicate requests in the parent application while a page is loading.
- Prefer CSS custom properties and shadow parts when changing the appearance.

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
