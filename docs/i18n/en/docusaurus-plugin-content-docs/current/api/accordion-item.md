---
title: 'Accordion Item'
---

import Props from '@ionic-internal/component-api/v1-sk/accordion-item/props.md';
import Events from '@ionic-internal/component-api/v1-sk/accordion-item/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/accordion-item/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/accordion-item/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/accordion-item/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/accordion-item/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<head>
  <title>Accordion Item: one drop-down item with headline and content</title>
  <meta
    name="description"
    content="Komponent wje-accordion-item predstavuje jednu interaktívnu položku akordeónu so slotmi pre headline, description, toggle a content, s vlastnými eventmi a verejnými metódami expand/collapse."
  />
</head>

<EncapsulationPill type="shadow" />

The `wje-accordion-item` is the actual interactive item inside `wje-accordion`. This is where the header click, state switching, ARIA links between headline and content, fallback toggle icon and open and close events are addressed.

## Basic use in the context of the group

The sample below uses a single entry inside `wje-accordion` to make it clear where the `headline`, `description` and `content` slots belong. The headline may contain additional auxiliary or action components in addition to the text.

The button in the `content` slot is inert while collapsed and becomes interactive automatically after expansion.

import Basic from '@site/static/usage/v1/accordion/basic/index.md';

<Basic />

## What's worth thinking about

- The `headline` slot forms a clickable header. After rendering, the component sets it to `role="button"`, `tabindex="0"`, `aria-controls` and `aria-expanded`.
- The `description` slot is the additional text in the header, and `content` holds the drop-down panel.
- The `toggle` slot is optional. If you don't fill it in, the component displays a fallback `wje-icon` with a chevron.
- The events `wje-accordion-item:open` and `wje-accordion-item:close` bubble to the parent `wje-accordion`.
- Program opening and closing are handled by the public methods `expand()` and `collapse()`.
- Colour variants are set via the `color` attribute; detailed visuals are tuned via shadow parts and CSS custom properties.

## Accessibility

- The headline is controlled by the `Enter` and `Space` keys.
- The panel content has `role="region"` and is linked to the headline via `aria-labelledby`.
- Collapsed content is inert, so it cannot receive focus or interaction; the component automatically reactivates it when expanded.
- If you're inserting multiple interactive elements into the headline, test to make sure they don't "fight" with clicking on the entire headline.

## Recommended practices

- Use the `headline` slot for a clear section title, not for an overly long paragraph of text.
- Keep the `description` slot brief; move detailed explanations to `content` rather than `content`.
- If you need a custom toggle appearance, fill the `toggle` slot, but keep the affordance that it is a dropdown element clear to the user.
- When programmatically opening and closing, think of consistency with the state of the parent `wje-accordion`.
- Do not toggle `hidden` or `inert` on the `content` slot from open/close events. The component manages its availability and animation automatically.
- Set the content's outer spacing with the `--wje-accordion-content-margin` shorthand token. Its default uses the global `--wje-spacing-small` token for the right, bottom, and left sides and preserves a `0.75rem` fallback when that token is unavailable.

```css
wje-accordion-item {
  --wje-accordion-content-margin: 0 var(--wje-spacing-medium) var(--wje-spacing-medium);
}
```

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
