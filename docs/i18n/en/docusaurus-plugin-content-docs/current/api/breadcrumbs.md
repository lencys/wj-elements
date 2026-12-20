---
title: 'Breadcrumbs'
---

import Props from '@ionic-internal/component-api/v1-sk/breadcrumbs/props.md';
import Events from '@ionic-internal/component-api/v1-sk/breadcrumbs/events.md';
import Methods from '@ionic-internal/component-api/v1-sk/breadcrumbs/methods.md';
import Parts from '@ionic-internal/component-api/v1-sk/breadcrumbs/parts.md';
import CustomProps from '@ionic-internal/component-api/v1-sk/breadcrumbs/custom-props.md';
import Slots from '@ionic-internal/component-api/v1-sk/breadcrumbs/slots.md';

<head>
  <title>Breadcrumbs | Navigation</title>
  <meta
    name="description"
    content="Breadcrumbs je komponent, ktorý zobrazuje cestu, po ktorej používateľ prešiel v rámci aplikácie alebo webu. Tento element zobrazuje hierarchické usporiadanie stránok, v ktorom každý segment."
  />
</head>

import EncapsulationPill from '@components/page/api/EncapsulationPill';

<EncapsulationPill type="shadow" />

Breadcrumbs is a component that displays the path a user has taken within an application or site. This element displays a hierarchical page layout in which each segment of the [**Breadcrumb**](../breadcrumb) path is a hyperlink, allowing a quick return to previous levels. Breadcrumbs may contain an icon.

## Basic usage

The sample shows a basic breadcrumb trail with several levels to make it clear how the navigation path is composed and where the active item is.

import Basic from '@site/static/usage/v1/breadcrumbs/basic/index.md';

<Basic />

## Data-driven items

Besides manually slotted `wje-breadcrumb` elements, you can drive the trail through the `items` property. The component creates breadcrumb elements from the array and compares subsequent updates against existing DOM by `id`, so only changed items are updated. You can also pass the same data as a JSON string through the `items` attribute when configuring the component directly in HTML.

```js
const breadcrumbs = document.querySelector('wje-breadcrumbs');

breadcrumbs.items = [
  { id: 'home', label: '', title: 'Home', href: '/', icon: 'home' },
  { id: 'documents', label: 'Documents', href: '/documents' },
  { id: 'invoice', label: 'Invoice', disabled: true, data: { folderId: 10 } },
];

breadcrumbs.addEventListener('wje-breadcrumbs:item-click', (event) => {
  const { item, index, originalEvent } = event.detail;

  if (item.disabled) {
    event.preventDefault();
  }
});
```

Each item supports `id`, `label`, `title`, `href`, `icon`, `disabled`, and custom `data`.
For icon-only items without a visible `label`, use `title` so the collapsed dropdown can display readable text.
Clicking a data-driven item dispatches `wje-breadcrumbs:item-click`; if the listener calls `event.preventDefault()`, the original navigation is stopped.

## Use with icons

The sample adds icons directly to breadcrumb items. It's useful when you need to distinguish sections more quickly visually, not just by text.

import IconsOnItems from '@site/static/usage/v1/breadcrumbs/icons/icons-on-items/index.md';

<IconsOnItems />

## Custom separator icon

The sample changes the default breadcrumb separator to a custom icon. This is useful when you want to bring the trail closer to the visual style of the rest of the app.

import CustomSeparators from '@site/static/usage/v1/breadcrumbs/icons/custom-separators/index.md';

<CustomSeparators />

## Collapsible breadcrumb

### Maximum number of items

If there are more items in the list than the value of `maxItems`, the list is collapsed. By default, only the first and last entries are displayed.

If you want breadcrumbs to collapse only below a specific viewport width, add the `breakpoint` attribute. It supports the `sm`, `md`, `lg`, `xl`, `2xl`/`xxl` tokens as well as a direct pixel value. Above the breakpoint, the trail remains expanded even when it has more items than `max-items`.

For toolbars or narrow headers, you can hide the whole trail behind one compact control below the breakpoint with `breakpoint-collapse="menu"`. Above the breakpoint, regular `max-items` shortening remains active; below the breakpoint, only the compact indicator remains in the toolbar and all breadcrumb items move into its mobile view or dropdown.

The mobile view is controlled by `collapsed-variant`. The existing `dropdown` value remains supported. Compact header variants are also available: `text`, `back`, `parent-title`, `menu-title`, and `sheet`. For a disk or file manager, `collapsed-variant="back"` is recommended because it shows the parent action and the current title:

```html
<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu" collapsed-variant="back">
  <wje-breadcrumb href="/disk">Disk</wje-breadcrumb>
  <wje-breadcrumb href="/disk/personal">Personal</wje-breadcrumb>
  <wje-breadcrumb>TESTS</wje-breadcrumb>
</wje-breadcrumbs>
```

You can change the default hamburger in this mode with `breakpoint-collapse-icon`, or replace the whole button through the `breakpoint-collapse-trigger` slot. When the slot is not provided, the default `wje-button` is rendered.

```html
<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu" breakpoint-collapse-icon="menu-2">
  <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
  <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
</wje-breadcrumbs>

<wje-breadcrumbs breakpoint="lg" breakpoint-collapse="menu">
  <wje-button slot="breakpoint-collapse-trigger" fill="outline" label="Breadcrumb menu">
    <wje-icon name="menu-2"></wje-icon>
  </wje-button>

  <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
  <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
</wje-breadcrumbs>
```

import MaxItems from '@site/static/usage/v1/breadcrumbs/collapsing-items/max-items/index.md';

<MaxItems />

### Number of items before or after packing

When items are collapsed, the number of items to be displayed can be controlled by adding the `itemsBeforeCollapse` and `itemsAfterCollapse` properties.

import ItemsBeforeAfter from '@site/static/usage/v1/breadcrumbs/collapsing-items/items-before-after/index.md';

<ItemsBeforeAfter />

### Drop-down window

Collapsed items can also be displayed as a dropdown using the `collapsed-variant` property with the value `dropdown`.

import PopoverOnClick from '@site/static/usage/v1/breadcrumbs/collapsing-items/popover-on-click/index.md';

<PopoverOnClick />

### Unpacking by clicking

If you don't want a drop-down menu, the default button option will show hidden items directly in the trail when you click on the collapse indicator.

import ExpandOnClick from '@site/static/usage/v1/breadcrumbs/collapsing-items/expand-on-click/index.md';

<ExpandOnClick />

## Editing styles

### Colour variants

Breadcrumb colors are modified via CSS variables on `wje-breadcrumb`, so you can also prepare your own meaning variants for specific trails.

import Colors from '@site/static/usage/v1/breadcrumbs/theming/colors/index.md';

<Colors />

### CSS custom variables

If you need to fine-tune the default look, edit the CSS variables for the text and hover state of individual breadcrumb items.

import CssProperties from '@site/static/usage/v1/breadcrumbs/theming/css-properties/index.md';

<CssProperties />

## When to use

Use `wje-breadcrumbs` when the user needs to navigate the application or transition between states/screens.

## When not to use

Do not use multiple parallel navigation patterns that compete with each other.

## Accessibility

Provide clear active/selected states, predictable tab order, and naming of controls.

## Recommended practices

- Keep the URL and UI state in sync to make the navigation reproducible.
- Use consistent item terminology across menus, breadcrumb and tabs.
- For deep structures, add auxiliary context (breadcrumb, title, icons).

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
