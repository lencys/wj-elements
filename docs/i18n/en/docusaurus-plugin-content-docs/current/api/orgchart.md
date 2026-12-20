---
title: OrgChart
description: Build an organization chart with Web Components using HTML or JSON data. Group employees into teams, filter departments and show teams without a manager.
---

import Props from '@ionic-internal/component-api/v1/orgchart/props.md';
import Methods from '@ionic-internal/component-api/v1/orgchart/methods.md';

`wje-orgchart` arranges cards in a tree and draws the lines between them. Use [OrgChartItem](./orgchart-item.md) for a person or department and [OrgChartGroup](./orgchart-group.md) to group cards into a team.

## Basic use

Place a nested `wje-orgchart` with `slot="child"` inside a `wje-orgchart-item`. Its items appear below the parent. Click the minus sign below **A** to collapse the branch containing **A1** and **A2**.

import Basic from '@site/static/usage/v1/orgchart/basic/index.md';

<Basic />

## Build an org chart from JSON {#creating-an-org-structure-using-json-data}

The example uses JavaScript to create a card for each person’s `name` and `role`. It builds a branch for their direct reports from the `reports` array. Select **Design** or **Engineering** to filter by the `team` field. Select **All teams** to restore the full chart.

[View live demo](https://elements.webjet.sk/usage/v1/orgchart/json/demo.html) · [Edit team.json in StackBlitz](https://stackblitz.com/github/lencys/wj-elements/tree/main/examples/orgchart?file=team.json)

import JsonExample from '@site/static/usage/v1/orgchart/json/index.md';

<JsonExample />

## Groups

Place team members inside a `wje-orgchart-group`. In the example, **B1** and **B2** share a group while **B3** has its own branch. Add the `title` attribute to give the group a heading.

import Group from '@site/static/usage/v1/orgchart/group/index.md';

<Group />

## Virtual nodes

For a department without a manager, use `virtual` on its item to keep the branch without displaying an empty card or an expand control. Add `flat` to the nested chart to remove the incoming line and the space it would occupy.

```html
<wje-orgchart-item virtual>
  <wje-orgchart slot="child" flat>
    <wje-orgchart-group title="Presales">
      <wje-orgchart-item>Oliver Ardo</wje-orgchart-item>
    </wje-orgchart-group>
  </wje-orgchart>
</wje-orgchart-item>
```

## Connector lines {#line}

A single line connects **A** to the **Team** group. To give each member a separate branch, place their item directly inside the nested chart.

import Line from '@site/static/usage/v1/orgchart/line/index.md';

<Line />

## Controls

Enter the ID `b2` in the search field and click the magnifying glass to center the matching card. The example uses its own JavaScript to handle search, panning and zooming.

import Controls from '@site/static/usage/v1/orgchart/controls/index.md';

<Controls />

## When to use

Use an org chart to show who leads each team and who reports to whom.

## When not to use

If people mainly need to look up contact details by name, a searchable directory is a better fit.

## Accessibility

Give the chart an accessible name with `aria-label`. Show each person’s name and role as text. If you add filters, check that people can use them with a keyboard.

## Recommended practices

For large organizations, let users focus on one department at a time. Allow horizontal scrolling on narrow screens.

## Attributes and properties

<Props />

## Events

The chart itself emits no custom events. Listen for `wje-orgchart-item:click` on individual cards and `wje-orgchart-group:click` on groups.

## Methods {#metódy}

<Methods />

## CSS shadow parts

Use `wje-orgchart::part(native)` to style the inner container that arranges items in a row.

## CSS custom properties {#css-custom-variables}

Use `--wje-orgchart-height-line` to set the height of the incoming line and `--wje-orgchart-item-width` to set the card width.

## Slots {#sloty}

Place items or groups in the chart’s default slot. The `child` slot belongs to `wje-orgchart-item` and accepts a nested chart for the next level.
