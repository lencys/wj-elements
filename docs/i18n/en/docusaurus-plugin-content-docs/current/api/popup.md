---
title: 'Popup'
---

import Props from '@ionic-internal/component-api/v1-sk/popup/props.md';
import Events from '@ionic-internal/component-api/v1-sk/popup/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/popup/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/popup/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/popup/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/popup/slots.md';

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

`wje-popup` is a low-level overlay used by components such as `wje-dropdown` and `wje-select`.
In addition to a classic floating panel anchored to a trigger, it supports a responsive mobile bottom sheet presentation.

## Closing on outside clicks

The boolean `stay-open` attribute or `stayOpen = true` property keeps the popup open when clicking outside or on the mobile backdrop, including portaled content.
It is disabled by default. The property can change while open; `false` removes the attribute and restores outside-click dismissal.
The `hide()` method still works, so the application can wire up its own X button. `wje-dropdown` automatically forwards the same setting to its popup.

## Mobile bottom sheet

Set `mobile-presentation="bottom-sheet"` and `mobile-break-point` when the popup should render as a sheet from the bottom below the configured width.
In this mode, the popup moves content into a portal, shows a backdrop, and disables Floating UI positioning so the panel stays attached to the bottom of the viewport.

```html
<wje-popup mobile-presentation="bottom-sheet" mobile-break-point="768">
  <wje-button slot="anchor">Open</wje-button>
  <wje-menu variant="context">
    <wje-menu-item>Confirm</wje-menu-item>
    <wje-menu-item>Cancel</wje-menu-item>
  </wje-menu>
</wje-popup>
```

The backdrop is available through `::part(backdrop)` and the panel through `::part(native)`.
Mobile sheet styling uses `--wje-popup-backdrop-background`, `--wje-popup-backdrop-opacity`,
`--wje-popup-mobile-background`, `--wje-popup-mobile-border-radius`, `--wje-popup-mobile-box-shadow`,
`--wje-popup-mobile-max-height`, `--wje-popup-mobile-transition-duration`, and `--wje-popup-mobile-transition-easing`.

When a popup has `size`, it normally stays locked to the anchor width.
Components that need wider loading content can internally enable `contentAwareSize` so the popup grows to fit its content.

## When to use

Use `wje-popup` when you build a custom overlay tied to a trigger or need the shared base for a menu, select, or contextual panel.

## When not to use

Don't use multiple competing feedback channels at the same time for one event.

## Accessibility

The trigger needs a clear accessible name, and menu-like content should set appropriate roles on nested items.
In mobile sheet mode, make sure backdrop dismiss is not the only way to close the overlay.

## Recommended practices

- For common dropdown scenarios, prefer higher-level components such as `wje-dropdown` or `wje-select`.
- In `portal` mode, verify that events and router links remain bound after content is moved.
- In mobile sheet mode, tune the backdrop and max-height with CSS variables for the concrete layout.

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
